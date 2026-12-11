-- Expert Parket og Mál: scheduled articles.
--
-- Run once in the Supabase SQL editor, after schema.sql. Safe to run again.
-- Three parts: an article dated in the future stays hidden until its time,
-- the panel may upload photographs, and the site rebuilds itself when an
-- article comes out so Google receives a finished page.

-- --------------------------------------------------------- 1. hidden until due
-- A scheduled article is a published one whose time has not come. The database
-- itself keeps it back, so it cannot be read early by asking the API directly.
drop policy if exists "published posts are public" on posts;
create policy "published posts are public"
  on posts for select
  using (status = 'published' and (published_at is null or published_at <= now()));

-- --------------------------------------------------------------- 2. photographs
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog', 'blog', true, 4194304, array['image/jpeg'])
on conflict (id) do nothing;

drop policy if exists "admins upload blog photos" on storage.objects;
create policy "admins upload blog photos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'blog' and public.is_admin());

-- ------------------------------------------------------------------ 3. rebuild
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Not exposed through the API, and nobody but the database owner may look in.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.site_rebuild (
  id boolean primary key default true check (id),
  -- articles due after this moment have not been built yet
  checked_at timestamptz not null default now(),
  -- something already public was edited, taken down or deleted
  dirty boolean not null default false,
  request_id bigint,
  attempts int not null default 0
);
insert into private.site_rebuild (id) values (true) on conflict (id) do nothing;

create or replace function private.mark_site_dirty()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (tg_op <> 'INSERT' and old.status = 'published' and coalesce(old.published_at, now()) <= now())
     or (tg_op <> 'DELETE' and new.status = 'published' and coalesce(new.published_at, now()) <= now())
  then
    update private.site_rebuild set dirty = true;
  end if;
  return null;
end;
$$;

drop trigger if exists posts_mark_site_dirty on public.posts;
create trigger posts_mark_site_dirty
  after insert or update or delete on public.posts
  for each row execute function private.mark_site_dirty();

-- Asks Vercel for a fresh build, at most once per run, and tries again when
-- Vercel did not accept the request.
create or replace function private.rebuild_site_if_needed()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  state private.site_rebuild%rowtype;
  hook text;
  answer int;
  due boolean;
  failed boolean := false;
begin
  select * into state from private.site_rebuild for update;

  if state.request_id is not null then
    select r.status_code into answer from net._http_response r where r.id = state.request_id;
    failed := found and coalesce(answer, 0) not between 200 and 299 and state.attempts < 5;
  end if;

  select state.dirty or failed or exists (
    select 1 from public.posts p
    where p.status = 'published' and p.published_at > state.checked_at and p.published_at <= now()
  ) into due;

  if not due then
    update private.site_rebuild set checked_at = now();
    return;
  end if;

  select s.decrypted_secret into hook from vault.decrypted_secrets s where s.name = 'vercel_deploy_hook';
  if hook is null then
    return; -- not connected yet; nothing is forgotten, the next run looks again
  end if;

  update private.site_rebuild
  set checked_at = now(),
      dirty = false,
      attempts = case when failed then state.attempts + 1 else 0 end,
      request_id = net.http_post(url := hook, body := '{}'::jsonb);
end;
$$;

select cron.schedule('rebuild-site', '*/5 * * * *', 'select private.rebuild_site_if_needed()');

-- -------------------------------------------------------------- 4. last, by hand
-- In Vercel: Settings, Git, Deploy Hooks, name "Articole", branch "main".
-- Paste the address it gives in place of the text below and run the line once.
-- The address is a password of sorts: never commit it, this repository is public.
--
--   select vault.create_secret('PASTE THE ADDRESS HERE', 'vercel_deploy_hook');
