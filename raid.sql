-- World raid: one shared boss HP pool for every player. Safe to run more than once.
create table if not exists public.raid(
  id bigserial primary key,
  boss int not null default 0,
  gen int not null default 1,
  hp bigint not null,
  max bigint not null,
  started timestamptz not null default now(),
  killed timestamptz);
create table if not exists public.raid_dmg(
  raid_id bigint not null references public.raid(id) on delete cascade,
  uid uuid not null,
  name text not null default 'Someone',
  dmg bigint not null default 0,
  hits int not null default 0,
  day date,
  day_hits int not null default 0,
  claimed boolean not null default false,
  primary key(raid_id,uid));
alter table public.raid enable row level security;
alter table public.raid_dmg enable row level security;
drop policy if exists raid_read on public.raid;
create policy raid_read on public.raid for select using (true);
drop policy if exists raid_dmg_read on public.raid_dmg;
create policy raid_dmg_read on public.raid_dmg for select using (true);

-- Current raid. Spawns the first one, and the next boss 6 hours after a kill (HP adjusts so a kill takes about 3 days).
create or replace function public.raid_current() returns public.raid
language plpgsql security definer set search_path=public as $$
declare r public.raid; v_hp bigint;
begin
  select * into r from public.raid order by id desc limit 1;
  if r.id is null then
    insert into public.raid(boss,gen,hp,max) values(0,1,400000,400000) returning * into r;
  elsif r.killed is not null and r.killed < now() - interval '6 hours' then
    -- self-balancing: aim for a kill in about 3 days
    v_hp := greatest(100000, least(r.max * 2, greatest(r.max / 2, (r.max * 72 / greatest(1, extract(epoch from r.killed - r.started) / 3600))::bigint)));
    insert into public.raid(boss,gen,hp,max) values((r.boss + 1) % 3, r.gen + 1, v_hp, v_hp) returning * into r;
  end if;
  return r;
end $$;

-- One raid attempt: 3 per player per day, damage capped per attempt.
create or replace function public.raid_hit(p_raid bigint, p_dmg bigint, p_name text) returns json
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); r public.raid; d public.raid_dmg; v_dmg bigint := greatest(0, least(coalesce(p_dmg,0), 150000));
begin
  if u is null then raise exception 'not signed in'; end if;
  select * into r from public.raid where id = p_raid for update;
  if r.id is null or r.killed is not null then raise exception 'raid over'; end if;
  insert into public.raid_dmg(raid_id,uid,name,day,day_hits) values(p_raid,u,left(coalesce(p_name,'Someone'),24),current_date,0)
    on conflict (raid_id,uid) do nothing;
  select * into d from public.raid_dmg where raid_id = p_raid and uid = u for update;
  if d.day is distinct from current_date then d.day_hits := 0; end if;
  if d.day_hits >= 3 then raise exception 'limit'; end if;
  v_dmg := least(v_dmg, r.hp);
  update public.raid set hp = hp - v_dmg, killed = case when hp - v_dmg <= 0 then now() else null end
    where id = p_raid returning * into r;
  update public.raid_dmg set dmg = raid_dmg.dmg + v_dmg, hits = hits + 1, day = current_date, day_hits = d.day_hits + 1,
    name = left(coalesce(p_name,'Someone'),24) where raid_id = p_raid and uid = u;
  return json_build_object('hp', r.hp, 'max', r.max, 'killed', r.killed is not null, 'mine', d.dmg + v_dmg, 'left', 2 - d.day_hits, 'dealt', v_dmg);
end $$;

-- My attempts left today on a raid.
create or replace function public.raid_left(p_raid bigint) returns int
language sql security definer set search_path=public as $$
  select case when day is distinct from current_date then 3 else greatest(0, 3 - day_hits) end
  from (select day, day_hits from public.raid_dmg where raid_id = p_raid and uid = auth.uid()
        union all select null::date, 0 limit 1) x;
$$;

-- Raids I helped kill and haven't claimed loot from.
create or replace function public.raid_unclaimed() returns setof bigint
language sql security definer set search_path=public as $$
  select d.raid_id from public.raid_dmg d join public.raid r on r.id = d.raid_id
  where d.uid = auth.uid() and not d.claimed and r.killed is not null and d.dmg > 0;
$$;

-- Claim loot once per killed raid. Returns your damage, your rank and the field size.
create or replace function public.raid_claim(p_raid bigint) returns json
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); d public.raid_dmg; v_rank int; v_n int; v_total bigint; r public.raid;
begin
  if u is null then raise exception 'not signed in'; end if;
  select * into r from public.raid where id = p_raid;
  if r.id is null or r.killed is null then raise exception 'not dead yet'; end if;
  select * into d from public.raid_dmg where raid_id = p_raid and uid = u for update;
  if d.uid is null or d.claimed or d.dmg <= 0 then raise exception 'nothing to claim'; end if;
  update public.raid_dmg set claimed = true where raid_id = p_raid and uid = u;
  select count(*) + 1 into v_rank from public.raid_dmg where raid_id = p_raid and dmg > d.dmg;
  select count(*), sum(dmg) into v_n, v_total from public.raid_dmg where raid_id = p_raid and dmg > 0;
  return json_build_object('dmg', d.dmg, 'rank', v_rank, 'n', v_n, 'total', v_total, 'boss', r.boss, 'gen', r.gen);
end $$;

grant select on public.raid, public.raid_dmg to anon, authenticated;
grant execute on function public.raid_current(), public.raid_hit(bigint,bigint,text), public.raid_left(bigint), public.raid_unclaimed(), public.raid_claim(bigint) to authenticated;
