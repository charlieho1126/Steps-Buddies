-- Accounts and saved progress. Each player can only reach their own rows.
-- Friends will get read access to each other when invite codes arrive.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (username = btrim(username) and char_length(username) between 1 and 20),
  invite_code text not null unique check (invite_code ~ '^[A-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);

-- The whole game as the app saves it. Balances and pets move into their own tables, changed only
-- by the server, before players can steal from each other.
create table public.game_saves (
  user_id uuid primary key references public.users (id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) < 200000),
  updated_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.game_saves enable row level security;

revoke all on public.users, public.game_saves from anon, authenticated;
grant select, update (username) on public.users to authenticated;
grant select, insert, update on public.game_saves to authenticated;

create policy "Players read their own profile" on public.users
  for select to authenticated using ((select auth.uid()) = id);
create policy "Players rename themselves" on public.users
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Players read their own save" on public.game_saves
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players create their own save" on public.game_saves
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Players update their own save" on public.game_saves
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger touch_updated_at before insert or update on public.game_saves
  for each row execute function private.touch_updated_at();

-- Gives every new account a profile. It must bypass row security because the player isn't signed
-- in yet while their account is being created.
create function private.create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  -- No 0, 1, I or O, which are easy to mix up when read aloud.
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  name text := btrim(left(btrim(coalesce(new.raw_user_meta_data ->> 'username', '')), 20));
  code text;
begin
  loop
    select string_agg(substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1), '')
      into code from generate_series(1, 6);
    insert into public.users (id, username, invite_code)
      values (new.id, coalesce(nullif(name, ''), 'Walker'), code)
      on conflict (invite_code) do nothing;
    exit when found;
  end loop;
  return new;
end;
$$;

revoke all on function private.create_profile(), private.touch_updated_at() from public;

create trigger create_profile after insert on auth.users
  for each row execute function private.create_profile();
