-- Drop tracking: every item that drops from a fight (Rare and above always, Common/Magic sampled with a weight). Safe to run more than once.
create table if not exists public.drop_log(
  id bigserial primary key,
  at timestamptz not null default now(),
  uid uuid not null,
  who text, cls text, lv int, mf int,
  src text, zone text, monster text,
  item text, base text, slot text, rarity text, ilvl int, set_k text,
  w int not null default 1);
create index if not exists drop_log_at on public.drop_log(at);
create index if not exists drop_log_uid_at on public.drop_log(uid, at);
create index if not exists drop_log_rar_at on public.drop_log(rarity, at);
alter table public.drop_log enable row level security;
drop policy if exists drop_admin_read on public.drop_log;
create policy drop_admin_read on public.drop_log for select to authenticated using (public.is_admin());

create or replace function public.log_drops(p_rows jsonb) returns int
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); n int; today_n int;
begin
  if u is null or jsonb_typeof(p_rows) <> 'array' then return 0; end if;
  select count(*) into today_n from drop_log where uid = u and at > now() - interval '1 day';
  if today_n > 8000 then return 0; end if;
  insert into drop_log(uid,who,cls,lv,mf,src,zone,monster,item,base,slot,rarity,ilvl,set_k,w)
  select u, left(r->>'who',24), left(r->>'cls',12), (r->>'lv')::int, (r->>'mf')::int, left(r->>'src',12), left(r->>'zone',24), left(r->>'monster',60),
    left(r->>'item',80), left(r->>'base',40), left(r->>'slot',10), left(r->>'r',10), (r->>'ilvl')::int, left(r->>'set',16),
    greatest(1, least(coalesce((r->>'w')::int,1), 20))
  from (select value r from jsonb_array_elements(p_rows) limit 80) q;
  get diagnostics n = row_count;
  if random() < 0.02 then delete from drop_log where at < now() - interval '60 days' and rarity in ('normal','magic','rare'); end if;
  return n;
end $$;

-- Admin dashboard data
create or replace function public.admin_drops(p_days int default 7) returns jsonb
language plpgsql security definer set search_path=public as $$
declare since timestamptz := now() - make_interval(days => greatest(1, least(p_days, 60))); r jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  with b as (select * from drop_log where at > since),
  f as (select zone, sum(w) n from combat_log where at > since and outcome = 'win' group by zone)
  select jsonb_build_object(
   'total', (select jsonb_build_object('drops', coalesce(sum(w),0), 'rows', count(*), 'players', count(distinct uid),
      'fights', (select coalesce(sum(n),0) from f)) from b),
   'rarity', (select coalesce(jsonb_object_agg(rarity, n),'{}') from (select rarity, sum(w) n from b group by rarity) q),
   'days', (select coalesce(jsonb_agg(x order by x->>'d'),'[]') from (select jsonb_build_object('d', to_char(date_trunc('day',at),'MM-DD'), 'n', sum(w),
      'rare', coalesce(sum(w) filter (where rarity='rare'),0), 'set', coalesce(sum(w) filter (where rarity='set'),0),
      'unique', coalesce(sum(w) filter (where rarity='unique'),0), 'ultra', coalesce(sum(w) filter (where rarity in ('ultra','raid')),0)) x from b group by date_trunc('day',at)) q),
   'sources', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', src, 'n', sum(w),
      'unique', coalesce(sum(w) filter (where rarity='unique'),0), 'set', coalesce(sum(w) filter (where rarity='set'),0), 'ultra', coalesce(sum(w) filter (where rarity in ('ultra','raid')),0)) x from b group by src) q),
   'zones', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', b.zone, 'n', sum(w), 'fights', max(f.n),
      'rare', coalesce(sum(w) filter (where rarity='rare'),0), 'set', coalesce(sum(w) filter (where rarity='set'),0), 'unique', coalesce(sum(w) filter (where rarity='unique'),0),
      'jewel', coalesce(sum(w) filter (where slot in ('neck','ear','ring')),0), 'jleg', coalesce(sum(w) filter (where slot in ('neck','ear','ring') and rarity in ('unique','set','ultra','raid')),0)) x
      from b left join f on f.zone = b.zone group by b.zone) q),
   'slots', (select coalesce(jsonb_agg(x),'[]') from (select jsonb_build_object('k', slot, 'n', sum(w),
      'normal', coalesce(sum(w) filter (where rarity='normal'),0), 'magic', coalesce(sum(w) filter (where rarity='magic'),0), 'rare', coalesce(sum(w) filter (where rarity='rare'),0),
      'set', coalesce(sum(w) filter (where rarity='set'),0), 'unique', coalesce(sum(w) filter (where rarity='unique'),0), 'ultra', coalesce(sum(w) filter (where rarity in ('ultra','raid')),0)) x from b group by slot) q),
   'mf', (select coalesce(jsonb_agg(x order by (x->>'k')::int),'[]') from (select jsonb_build_object('k', least(mf,300)/50*50, 'n', sum(w),
      'leg', round(((sum(w) filter (where rarity='unique'))::numeric*100/sum(w)),2), 'set', round(((sum(w) filter (where rarity='set'))::numeric*100/sum(w)),2),
      'rare', round(((sum(w) filter (where rarity='rare'))::numeric*100/sum(w)),2)) x from b where src in ('zone','dungeon','elite','boss','mob') group by least(mf,300)/50) q),
   'items', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', item, 'r', rarity, 'slot', max(slot), 'n', sum(w), 'players', count(distinct uid), 'last', max(at)) x
      from b where rarity in ('set','unique','ultra','raid') group by item, rarity) q),
   'notable', (select coalesce(jsonb_agg(x),'[]') from (select jsonb_build_object('at', at, 'who', coalesce(who, split_part(au.email,'@',1)), 'lv', lv, 'cls', cls, 'src', src, 'zone', zone, 'monster', monster,
      'item', item, 'slot', slot, 'r', rarity, 'mf', mf) x from b left join auth.users au on au.id = b.uid
      where rarity in ('set','unique','ultra','raid') order by at desc limit 80) q),
   'players', (select coalesce(jsonb_agg(x order by (x->>'n')::int desc),'[]') from (select jsonb_build_object('k', coalesce(max(who), split_part(max(au.email),'@',1)), 'n', sum(w),
      'unique', coalesce(sum(w) filter (where rarity='unique'),0), 'set', coalesce(sum(w) filter (where rarity='set'),0), 'ultra', coalesce(sum(w) filter (where rarity in ('ultra','raid')),0)) x
      from b left join auth.users au on au.id = b.uid group by b.uid) q)
  ) into r;
  return r;
end $$;

create or replace function public.admin_drops_raw(p_days int default 7, p_limit int default 20000) returns setof public.drop_log
language plpgsql security definer set search_path=public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return query select * from drop_log where at > now() - make_interval(days => greatest(1, least(p_days,60))) order by at desc limit least(p_limit, 50000);
end $$;

grant execute on function public.log_drops(jsonb), public.admin_drops(int), public.admin_drops_raw(int,int) to authenticated;
