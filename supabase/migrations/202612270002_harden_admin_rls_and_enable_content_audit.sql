create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_active_admin()
returns boolean language sql stable security definer set search_path = ''
as $function$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()) and is_active = true);
$function$;
create or replace function private.is_owner()
returns boolean language sql stable security definer set search_path = ''
as $function$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()) and role = 'owner' and is_active = true);
$function$;
revoke all on function private.is_active_admin() from public, anon;
revoke all on function private.is_owner() from public, anon;
grant execute on function private.is_active_admin() to authenticated;
grant execute on function private.is_owner() to authenticated;

drop policy "admins read own admin profile" on public.admin_users;
drop policy "owners manage admin users" on public.admin_users;
create policy "admins and owners read admin profiles" on public.admin_users for select to authenticated
using ((user_id = (select auth.uid()) and is_active = true) or (select private.is_owner()));
create policy "owners insert admin users" on public.admin_users for insert to authenticated
with check ((select private.is_owner()));
create policy "owners update admin users" on public.admin_users for update to authenticated
using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owners delete admin users" on public.admin_users for delete to authenticated
using ((select private.is_owner()));

drop policy "public read published content" on public.content;
drop policy "admins read all content" on public.content;
create policy "public and admins read content" on public.content for select to anon, authenticated
using ((status = 'published' and published_at <= now()) or (select private.is_active_admin()));
drop policy "admins insert content" on public.content;
create policy "admins insert content" on public.content for insert to authenticated
with check ((select private.is_active_admin()) and created_by = (select auth.uid()));
drop policy "admins update content" on public.content;
create policy "admins update content" on public.content for update to authenticated
using ((select private.is_active_admin())) with check ((select private.is_active_admin()));
drop policy "owners delete content" on public.content;
create policy "owners delete content" on public.content for delete to authenticated
using ((select private.is_owner()));

drop policy "admins manage media metadata" on public.media_assets;
create policy "admins manage media metadata" on public.media_assets for all to authenticated
using ((select private.is_active_admin())) with check ((select private.is_active_admin()));

drop policy "owners read audit logs" on public.audit_logs;
create policy "owners read audit logs" on public.audit_logs for select to authenticated
using ((select private.is_owner()));

drop policy "admins upload ABX media" on storage.objects;
drop policy "admins update ABX media" on storage.objects;
drop policy "admins delete ABX media" on storage.objects;
create policy "admins upload ABX media" on storage.objects for insert to authenticated
with check (bucket_id = 'abx-media' and (select private.is_active_admin()));
create policy "admins update ABX media" on storage.objects for update to authenticated
using (bucket_id = 'abx-media' and (select private.is_active_admin()))
with check (bucket_id = 'abx-media' and (select private.is_active_admin()));
create policy "admins delete ABX media" on storage.objects for delete to authenticated
using (bucket_id = 'abx-media' and (select private.is_active_admin()));

revoke all on function public.is_active_admin() from public, anon, authenticated;
revoke all on function public.is_owner() from public, anon, authenticated;
drop function public.is_active_admin();
drop function public.is_owner();

create index if not exists content_created_by_idx on public.content(created_by);
create index if not exists content_updated_by_idx on public.content(updated_by);
create index if not exists media_assets_created_by_idx on public.media_assets(created_by);
create index if not exists audit_logs_actor_created_idx on public.audit_logs(actor_id, created_at desc);

create or replace function private.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $function$
begin new.updated_at = now(); return new; end;
$function$;
revoke all on function private.set_updated_at() from public, anon, authenticated;
create trigger content_set_updated_at before update on public.content
for each row execute function private.set_updated_at();
create trigger admin_users_set_updated_at before update on public.admin_users
for each row execute function private.set_updated_at();

create or replace function private.log_content_change()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare target_id uuid; target_kind text; target_slug text;
begin
  if tg_op = 'DELETE' then
    target_id := old.id; target_kind := old.kind::text; target_slug := old.slug;
  else
    target_id := new.id; target_kind := new.kind::text; target_slug := new.slug;
  end if;
  insert into public.audit_logs(actor_id, action, entity_type, entity_id, metadata)
  values ((select auth.uid()), lower(tg_op), 'content', target_id,
    jsonb_build_object('kind', target_kind, 'slug', target_slug));
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$function$;
revoke all on function private.log_content_change() from public, anon, authenticated;
create trigger content_audit_log after insert or update or delete on public.content
for each row execute function private.log_content_change();
