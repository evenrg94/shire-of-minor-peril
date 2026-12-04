-- Combat Lab: a log of fights, live tuning knobs, and the shared stats monsters learn from. Safe to run more than once.
create table if not exists public.combat_log(
  id bigserial primary key,
  at timestamptz not null default now(),
  uid uuid not null,
  cls text, lv int, gp int,
  zone text, fam text, monster text, mlv int, kind text,
  outcome text, rounds int, hp_lost real, dealt int, pots int,
  k_melee int default 0, k_spell int default 0, k_verbal int default 0, k_item int default 0,
  tier int default 0, moves text[], resist text, weak text, hard real, w int not null default 1);
create index if not exists combat_log_at on public.combat_log(at);
create index if not exists combat_log_fam_at on public.combat_log(fam, at);
create index if not exists combat_log_uid_at on public.combat_log(uid, at);
alter table public.combat_log enable row level security;
drop policy if exists combat_admin_read on public.combat_log;
create policy combat_admin_read on public.combat_log for select to authenticated using (public.is_admin());

-- Live tuning knobs: everyone reads, only admins write.
create table if not exists public.game_knobs(k text primary key, v jsonb not null, updated timestamptz not null default now(), by uuid);
alter table public.game_knobs enable row level security;
drop policy if exists knobs_read on public.game_knobs;
create policy knobs_read on public.game_knobs for select using (true);
insert into public.game_knobs(k,v) values
 ('hard','1.5'),('ai_on','true'),('target_win','0.9'),('max_tier','3'),('sample','0.35'),('move_every','3'),('mercy','2')
 on conflict (k) do nothing;

create or replace function public.set_knob(p_k text, p_v jsonb) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if p_v is null or p_v = 'null'::jsonb then delete from game_knobs where k = p_k;
  else insert into game_knobs(k,v,updated,by) values(p_k,p_v,now(),auth.uid()) on conflict (k) do update set v=excluded.v, updated=now(), by=auth.uid(); end if;
end $$;

-- Players send fights in small batches. Capped per player per day; old rows are pruned now and then.
create or replace function public.log_combat(p_rows jsonb) returns int
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); n int; today_n int;
begin
  if u is null or jsonb_typeof(p_rows) <> 'array' then return 0; end if;
  select count(*) into today_n from combat_log where uid = u and at > now() - interval '1 day';
  if today_n > 6000 then return 0; end if;
  insert into combat_log(uid,cls,lv,gp,zone,fam,monster,mlv,kind,outcome,rounds,hp_lost,dealt,pots,k_melee,k_spell,k_verbal,k_item,tier,moves,resist,weak,hard,w)
  select u, left(r->>'cls',12), (r->>'lv')::int, (r->>'gp')::int, left(r->>'zone',24), left(r->>'fam',40), left(r->>'monster',60), (r->>'mlv')::int, left(r->>'kind',10),
    left(r->>'outcome',8), least((r->>'rounds')::int,999), greatest(-1,least((r->>'hp_lost')::real,1)), (r->>'dealt')::int, (r->>'pots')::int,
    coalesce((r->>'km')::int,0), coalesce((r->>'ks')::int,0), coalesce((r->>'kv')::int,0), coalesce((r->>'ki')::int,0),
    coalesce((r->>'tier')::int,0), array(select left(x,16) from jsonb_array_elements_text(coalesce(r->'moves','[]'::jsonb)) x limit 6),
    left(r->>'res',8), left(r->>'weak',8), (r->>'hard')::real, greatest(1,least(coalesce((r->>'w')::int,1),10))
  from (select value r from jsonb_array_elements(p_rows) limit 60) q;
  get diagnostics n = row_count;
  if random() < 0.02 then delete from combat_log where at < now() - interval '45 days'; end if;
  return n;
end $$;

-- What monsters learn from: last 7 days per monster family, cached for 10 minutes.
create table if not exists public.monster_meta_cache(id int primary key, data jsonb, at timestamptz);
alter table public.monster_meta_cache enable row level security;
create or replace function public.monster_meta() returns jsonb
language plpgsql security definer set search_path=public as $$
declare c record; d jsonb;
begin
  select * into c from monster_meta_cache where id = 1;
  if c.id is not null and c.at > now() - interval '10 minutes' then return c.data; end if;
  select coalesce(jsonb_object_agg(fam, j), '{}'::jsonb) into d from (
    select fam, jsonb_build_object('n', sum(w), 'win', round((sum(w) filter (where outcome='win'))::numeric / sum(w), 3),
      'hp', round((sum(hp_lost*w)/sum(w))::numeric, 3), 'r', round((sum(rounds*w)::numeric/sum(w)), 1),
      'km', sum(k_melee*w), 'ks', sum(k_spell*w), 'kv', sum(k_verbal*w), 'ki', sum(k_item*w)) j
    from combat_log where at > now() - interval '7 days' and outcome in ('win','lose') and fam is not null and lv <= mlv + 4
    group by fam having sum(w) >= 12) q;
  insert into monster_meta_cache(id,data,at) values(1,d,now()) on conflict (id) do update set data=excluded.data, at=excluded.at;
  return d;
end $$;

-- Admin dashboard: one call returns everything the Combat Lab needs.
create or replace function public.admin_combat(p_days int default 7) returns jsonb
language plpgsql security definer set search_path=public as $$
declare since timestamptz := now() - make_interval(days => greatest(1, least(p_days, 45))); r jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  with b as (select * from combat_log where at > since)
  select jsonb_build_object(
   'total', (select jsonb_build_object('fights', coalesce(sum(w),0), 'rows', count(*), 'players', count(distinct uid),
       'win', round(((sum(w) filter (where outcome='win'))::numeric / nullif(sum(w),0)), 3),
       'lose', coalesce(sum(w) filter (where outcome='lose'),0), 'flee', coalesce(sum(w) filter (where outcome='flee'),0),
       'rounds', round((sum(rounds*w)::numeric/nullif(sum(w),0)),1), 'hp', round((sum(hp_lost*w)/nullif(sum(w),0))::numeric,3)) from b),
   'days', (select coalesce(jsonb_agg(x order by x->>'d'),'[]') from (select jsonb_build_object('d', to_char(date_trunc('day',at),'MM-DD'), 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3)) x from b group by date_trunc('day',at)) q),
   'zones', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', zone, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3),
       'r', round((sum(rounds*w)::numeric/sum(w)),1), 'lv', round(avg(lv),0), 'mlv', round(avg(mlv),0)) x from b group by zone) q),
   'classes', (select coalesce(jsonb_agg(x),'[]') from (select jsonb_build_object('k', cls, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3),
       'r', round((sum(rounds*w)::numeric/sum(w)),1), 'dealt', round(avg(dealt),0)) x from b group by cls) q),
   'levels', (select coalesce(jsonb_agg(x order by (x->>'k')::int),'[]') from (select jsonb_build_object('k', (lv/5)*5, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3)) x from b group by lv/5) q),
   'kinds', (select coalesce(jsonb_agg(x),'[]') from (select jsonb_build_object('k', kind, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3)) x from b group by kind) q),
   'tiers', (select coalesce(jsonb_agg(x order by (x->>'k')::int),'[]') from (select jsonb_build_object('k', tier, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3), 'r', round((sum(rounds*w)::numeric/sum(w)),1)) x from b group by tier) q),
   'moves', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', m, 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3)) x
       from b, unnest(moves) m group by m) q),
   'fams', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', fam, 'name', max(monster), 'zone', max(zone), 'n', sum(w),
       'win', round(((sum(w) filter (where outcome='win'))::numeric/sum(w)),3), 'hp', round((sum(hp_lost*w)/sum(w))::numeric,3), 'r', round((sum(rounds*w)::numeric/sum(w)),1),
       'tier', max(tier), 'res', max(resist), 'weak', max(weak),
       'km', sum(k_melee*w), 'ks', sum(k_spell*w), 'kv', sum(k_verbal*w), 'ki', sum(k_item*w)) x from b where fam is not null group by fam) q),
   'recent', (select coalesce(jsonb_agg(x),'[]') from (select jsonb_build_object('at', at, 'cls', cls, 'lv', lv, 'zone', zone, 'monster', monster, 'mlv', mlv, 'kind', kind,
       'outcome', outcome, 'rounds', rounds, 'hp', hp_lost, 'tier', tier, 'moves', moves) x from b order by at desc limit 60) q)
  ) into r;
  return r;
end $$;

-- Raw rows for CSV download.
create or replace function public.admin_combat_raw(p_days int default 7, p_limit int default 20000) returns setof public.combat_log
language plpgsql security definer set search_path=public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return query select * from combat_log where at > now() - make_interval(days => greatest(1, least(p_days,45))) order by at desc limit least(p_limit, 50000);
end $$;

grant select on public.game_knobs to anon, authenticated;
grant execute on function public.log_combat(jsonb), public.monster_meta(), public.set_knob(text,jsonb), public.admin_combat(int), public.admin_combat_raw(int,int) to authenticated;
grant execute on function public.monster_meta() to anon;
