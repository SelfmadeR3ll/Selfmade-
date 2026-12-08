-- Phase 1: companies, team members (profiles), invites.
-- Every table carries company_id and has row-level security on (see CLAUDE.md).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- tables
create table public.companies (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 100),
  industry    text not null default 'Delivery',
  timezone    text not null default 'America/New_York',
  created_at  timestamptz not null default now()
);

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  company_id  uuid not null references public.companies (id) on delete cascade,
  full_name   text not null check (char_length(full_name) between 1 and 100),
  phone       text,
  role        text not null check (role in ('owner', 'manager', 'employee')),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);
create index profiles_company_id_idx on public.profiles (company_id);

create table public.invites (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references public.companies (id) on delete cascade,
  code        text not null unique default encode(gen_random_bytes(9), 'hex'),
  role        text not null check (role in ('manager', 'employee')),
  full_name   text,
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null default now() + interval '14 days',
  used_by     uuid references public.profiles (id) on delete set null,
  used_at     timestamptz
);
create index invites_company_id_idx on public.invites (company_id);

-- ---------------------------------------------------------------- helpers
-- SECURITY DEFINER so policies can look up the caller's company without recursing into profiles' own RLS.
create or replace function public.my_company_id() returns uuid
language sql stable security definer set search_path = public as $$
  select company_id from public.profiles where id = auth.uid() and active
$$;

create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and active
$$;

create or replace function public.is_manager() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.my_role() in ('owner', 'manager'), false)
$$;

-- ---------------------------------------------------------------- RLS
alter table public.companies enable row level security;
alter table public.profiles  enable row level security;
alter table public.invites   enable row level security;

-- companies: members read their own company; only the owner edits it. Created only through create_company().
create policy companies_select on public.companies for select to authenticated
  using (id = public.my_company_id());
create policy companies_update on public.companies for update to authenticated
  using (id = public.my_company_id() and public.my_role() = 'owner')
  with check (id = public.my_company_id());

-- profiles: members see their teammates; you edit yourself, managers edit the team. Created only through RPCs.
create policy profiles_select on public.profiles for select to authenticated
  using (company_id = public.my_company_id());
create policy profiles_update on public.profiles for update to authenticated
  using (company_id = public.my_company_id() and (id = auth.uid() or public.is_manager()))
  with check (company_id = public.my_company_id());

-- invites: managers only.
create policy invites_select on public.invites for select to authenticated
  using (company_id = public.my_company_id() and public.is_manager());
create policy invites_insert on public.invites for insert to authenticated
  with check (
    company_id = public.my_company_id() and public.is_manager()
    and (role = 'employee' or public.my_role() = 'owner')  -- only the owner can invite managers
  );
create policy invites_delete on public.invites for delete to authenticated
  using (company_id = public.my_company_id() and public.is_manager() and used_at is null);

-- Guard columns a policy can't express: nobody moves companies, nobody promotes themselves,
-- only the owner can create or change owners/managers, and the owner can't be demoted or deactivated by others.
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  caller_role text := public.my_role();
begin
  if new.company_id <> old.company_id or new.id <> old.id then
    raise exception 'Cannot move a team member to another company';
  end if;
  if new.role <> old.role or new.active <> old.active then
    if new.id = auth.uid() then
      raise exception 'You cannot change your own role or status';
    end if;
    if old.role = 'owner' then
      raise exception 'The owner cannot be changed';
    end if;
    if caller_role = 'manager' and (new.role <> 'employee' or old.role <> 'employee') then
      raise exception 'Only the owner can change managers';
    end if;
    if new.role = 'owner' then
      raise exception 'There is only one owner';
    end if;
  end if;
  return new;
end $$;

create trigger profiles_protect before update on public.profiles
  for each row execute function public.protect_profile();

-- ---------------------------------------------------------------- RPCs (the only way to create companies/profiles)
-- Sign-up: the new user creates a company and becomes its owner.
create or replace function public.create_company(company_name text, industry text, full_name text, phone text default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  new_company uuid;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if exists (select 1 from public.profiles where id = auth.uid()) then
    raise exception 'You already belong to a company';
  end if;
  insert into public.companies (name, industry) values (trim(company_name), coalesce(nullif(trim(industry), ''), 'Delivery'))
    returning id into new_company;
  insert into public.profiles (id, company_id, full_name, phone, role)
    values (auth.uid(), new_company, trim(full_name), nullif(trim(phone), ''), 'owner');
  return new_company;
end $$;

-- Joining: a signed-in user with no company redeems an invite code.
create or replace function public.accept_invite(invite_code text, full_name text, phone text default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  inv public.invites;
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if exists (select 1 from public.profiles where id = auth.uid()) then
    raise exception 'You already belong to a company';
  end if;
  select * into inv from public.invites
    where code = invite_code and used_at is null and expires_at > now()
    for update;
  if not found then raise exception 'This invite link is invalid or has expired'; end if;
  insert into public.profiles (id, company_id, full_name, phone, role)
    values (auth.uid(), inv.company_id, trim(full_name), nullif(trim(phone), ''), inv.role);
  update public.invites set used_by = auth.uid(), used_at = now() where id = inv.id;
  return inv.company_id;
end $$;

-- Lets the join page say "You're invited to join <company> as <role>" before signing in. Reveals nothing else.
create or replace function public.invite_preview(invite_code text)
returns table (company_name text, role text, full_name text)
language sql stable security definer set search_path = public as $$
  select c.name, i.role, i.full_name
  from public.invites i join public.companies c on c.id = i.company_id
  where i.code = invite_code and i.used_at is null and i.expires_at > now()
$$;

-- Lock down: RPCs callable only by the roles that need them.
revoke all on function public.create_company(text, text, text, text) from public, anon;
revoke all on function public.accept_invite(text, text, text) from public, anon;
grant execute on function public.create_company(text, text, text, text) to authenticated;
grant execute on function public.accept_invite(text, text, text) to authenticated;
grant execute on function public.invite_preview(text) to anon, authenticated;
revoke all on function public.protect_profile() from public, anon, authenticated;
