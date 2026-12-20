-- Delete your own account (build 206, B-051).
-- Run in the Supabase SQL editor (or with supabase db push) once before the
-- Account "Delete my account" button can remove a login.
--
-- The browser never holds a service key. This function runs as its owner
-- (security definer) and acts only on the signed-in user (auth.uid()).
-- Progress is removed first, then the auth user. Daily scores, profile,
-- friend requests, friendships, weekly XP, quests and weekly results are
-- linked to auth.users with ON DELETE CASCADE, so they go with the user.

create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;

  delete from public.progress where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
