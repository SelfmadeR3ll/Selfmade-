-- Security tests for Phase 1. Run with: npm run test:db
-- Each block acts as a specific signed-in user and asserts what they can and cannot do.
\set ON_ERROR_STOP on

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'owner-a@test'),
  ('00000000-0000-0000-0000-00000000000b', 'owner-b@test'),
  ('00000000-0000-0000-0000-0000000000a2', 'driver-a@test'),
  ('00000000-0000-0000-0000-0000000000a3', 'manager-a@test');

create or replace function pg_temp.as_user(uid text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', uid, false);
  execute 'set role authenticated';
end $$;

create or replace function pg_temp.expect_error(stmt text, label text) returns void language plpgsql as $$
begin
  begin
    execute stmt;
  exception when others then
    raise notice 'PASS  %', label;
    return;
  end;
  raise exception 'FAIL  % (statement succeeded but should have failed)', label;
end $$;

create or replace function pg_temp.expect(ok boolean, label text) returns void language plpgsql as $$
begin
  if ok then raise notice 'PASS  %', label; else raise exception 'FAIL  %', label; end if;
end $$;

-- Owners A and B each create a company
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select public.create_company('Alpha Delivery', 'Delivery', 'Olivia Owner');
reset role;
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select public.create_company('Bravo Lawn', 'Landscaping', 'Ben Owner');
reset role;

-- Owner A
select pg_temp.as_user('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect((select count(*) from public.companies) = 1, 'owner sees only their own company');
select pg_temp.expect((select name from public.companies) = 'Alpha Delivery', 'owner sees the right company');
select pg_temp.expect((select count(*) from public.profiles) = 1, 'owner sees only their own team');
select pg_temp.expect_error($$select public.create_company('Again', 'Delivery', 'X')$$, 'cannot create a second company');
insert into public.invites (company_id, role, full_name, code)
  values (public.my_company_id(), 'employee', 'Dee Driver', 'invite-driver');
insert into public.invites (company_id, role, full_name, code)
  values (public.my_company_id(), 'manager', 'Max Manager', 'invite-manager');
select pg_temp.expect_error(
  $$insert into public.invites (company_id, role, code) values (gen_random_uuid(), 'employee', 'sneaky')$$,
  'cannot create an invite for another company');
select pg_temp.expect_error($$insert into public.profiles (id, company_id, full_name, role)
  values ('00000000-0000-0000-0000-0000000000a2', public.my_company_id(), 'Fake', 'employee')$$,
  'cannot insert profiles directly (must use an invite)');
reset role;

-- Owner B cannot see or touch company A
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
select pg_temp.expect((select count(*) from public.companies where name = 'Alpha Delivery') = 0, 'company B cannot see company A');
select pg_temp.expect((select count(*) from public.profiles where full_name = 'Olivia Owner') = 0, 'company B cannot see company A team');
select pg_temp.expect((select count(*) from public.invites) = 0, 'company B cannot see company A invites');
update public.companies set name = 'Hacked' where name = 'Alpha Delivery';
reset role;
select pg_temp.expect((select name from public.companies where id = (select company_id from public.profiles where id = '00000000-0000-0000-0000-00000000000a')) = 'Alpha Delivery', 'company B could not rename company A');

-- Anyone can preview an invite, but only valid codes
set role anon;
select pg_temp.expect((select company_name from public.invite_preview('invite-driver')) = 'Alpha Delivery', 'invite preview shows the company');
select pg_temp.expect((select count(*) from public.invite_preview('wrong-code')) = 0, 'bad invite code shows nothing');
select pg_temp.expect((select count(*) from public.companies) = 0, 'signed-out visitors see no companies');
reset role;

-- Driver joins company A
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a2');
select public.accept_invite('invite-driver', 'Dee Driver');
select pg_temp.expect(public.my_role() = 'employee', 'driver joined as employee');
select pg_temp.expect((select count(*) from public.profiles) = 2, 'driver sees teammates');
select pg_temp.expect((select count(*) from public.invites) = 0, 'employee cannot see invites');
select pg_temp.expect_error($$update public.profiles set role = 'manager' where id = auth.uid()$$, 'employee cannot promote themselves');
update public.profiles set full_name = 'Not Olivia' where role = 'owner';
select pg_temp.expect((select full_name from public.profiles where role = 'owner') = 'Olivia Owner', 'employee cannot edit other team members');
update public.profiles set phone = '555-0100' where id = auth.uid();
select pg_temp.expect((select phone from public.profiles where id = auth.uid()) = '555-0100', 'employee can edit their own phone');
reset role;

-- A used invite cannot be reused
select pg_temp.as_user('00000000-0000-0000-0000-00000000000b');
reset role;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a3');
select pg_temp.expect_error($$select public.accept_invite('invite-driver', 'Reuse')$$, 'used invite cannot be reused');
select public.accept_invite('invite-manager', 'Max Manager');
select pg_temp.expect(public.is_manager(), 'manager joined as manager');
select pg_temp.expect((select count(*) from public.invites) = 2, 'manager can see invites');
select pg_temp.expect_error($$update public.profiles set role = 'manager' where full_name = 'Dee Driver'$$, 'manager cannot create other managers');
select pg_temp.expect_error($$update public.profiles set active = false where role = 'owner'$$, 'manager cannot deactivate the owner');
select pg_temp.expect_error($$insert into public.invites (company_id, role) values (public.my_company_id(), 'manager')$$, 'manager cannot invite other managers');
insert into public.invites (company_id, role) values (public.my_company_id(), 'employee');
select pg_temp.expect(true, 'manager can invite employees');
update public.profiles set active = false where full_name = 'Dee Driver';
reset role;

-- Deactivated employees lose access
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a2');
select pg_temp.expect((select count(*) from public.profiles) = 0, 'deactivated employee sees nothing');
reset role;

\echo 'ALL DATABASE SECURITY TESTS PASSED'
