create extension if not exists pgcrypto;

create type public.content_kind as enum ('page', 'service', 'project', 'article');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.admin_role as enum ('owner', 'editor');

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.admin_role not null default 'editor',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.content (
  id uuid primary key default gen_random_uuid(),
  kind public.content_kind not null,
  title text not null check (char_length(title) between 1 and 160),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null default '' check (char_length(summary) <= 320),
  body jsonb not null default '{}'::jsonb,
  featured_image text,
  image_alt text not null default '',
  category text,
  tags text[] not null default '{}',
  seo_title text not null default '',
  seo_description text not null default '',
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (kind, slug),
  check (status <> 'published' or published_at is not null)
);
create index content_publication_idx on public.content (kind, published_at desc, created_at desc) where status = 'published';
create index content_status_updated_idx on public.content (status, updated_at desc);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null,
  byte_size bigint not null check (byte_size > 0),
  width integer,
  height integer,
  alt_text text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_active_admin()
returns boolean language sql stable security definer set search_path = ''
as $function$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid()) and is_active = true
  );
$function$;

create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = ''
as $function$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
      and role = 'owner'
      and is_active = true
  );
$function$;

revoke all on function public.is_active_admin() from public, anon;
revoke all on function public.is_owner() from public, anon;
grant execute on function public.is_active_admin() to authenticated;
grant execute on function public.is_owner() to authenticated;

alter table public.admin_users enable row level security;
alter table public.content enable row level security;
alter table public.media_assets enable row level security;
alter table public.audit_logs enable row level security;

create policy "admins read own admin profile"
on public.admin_users for select to authenticated
using (user_id = (select auth.uid()) and is_active = true);

create policy "owners manage admin users"
on public.admin_users for all to authenticated
using (public.is_owner())
with check (public.is_owner());

create policy "public read published content"
on public.content for select to anon, authenticated
using (status = 'published' and published_at <= now());

create policy "admins read all content"
on public.content for select to authenticated
using (public.is_active_admin());

create policy "admins insert content"
on public.content for insert to authenticated
with check (public.is_active_admin() and created_by = (select auth.uid()));

create policy "admins update content"
on public.content for update to authenticated
using (public.is_active_admin())
with check (public.is_active_admin());

create policy "owners delete content"
on public.content for delete to authenticated
using (public.is_owner());

create policy "admins manage media metadata"
on public.media_assets for all to authenticated
using (public.is_active_admin())
with check (public.is_active_admin());

create policy "owners read audit logs"
on public.audit_logs for select to authenticated
using (public.is_owner());

grant select on public.content to anon, authenticated;
grant select, insert, update, delete on public.content to authenticated;
grant select on public.admin_users to authenticated;
grant insert, update, delete on public.admin_users to authenticated;
grant select, insert, update, delete on public.media_assets to authenticated;
grant select on public.audit_logs to authenticated;
grant usage, select on sequence public.audit_logs_id_seq to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'abx-media',
  'abx-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "public can read ABX media"
on storage.objects for select to anon, authenticated
using (bucket_id = 'abx-media');

create policy "admins upload ABX media"
on storage.objects for insert to authenticated
with check (bucket_id = 'abx-media' and public.is_active_admin());

create policy "admins update ABX media"
on storage.objects for update to authenticated
using (bucket_id = 'abx-media' and public.is_active_admin())
with check (bucket_id = 'abx-media' and public.is_active_admin());

create policy "admins delete ABX media"
on storage.objects for delete to authenticated
using (bucket_id = 'abx-media' and public.is_active_admin());
