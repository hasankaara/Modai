create table if not exists public.modai_roadmap_state (
  id smallint primary key check (id = 1),
  launch_date text not null,
  categories jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.modai_roadmap_state enable row level security;
revoke all on table public.modai_roadmap_state from anon, authenticated;
grant select, insert, update, delete on table public.modai_roadmap_state to service_role;

insert into public.modai_roadmap_state (id, launch_date, categories)
values (
  1,
  'Şubat 2027',
  jsonb_build_array(
    jsonb_build_object(
      'id', 'windows',
      'title', 'Windows desteği',
      'progress', 100,
      'current', 'İlk sürüm Windows için hazırlanıyor.',
      'next', 'Temiz kurulum ve güncelleme akışını sınamak.'
    ),
    jsonb_build_object(
      'id', 'minecraft-versions',
      'title', 'Minecraft sürümleri',
      'progress', 100,
      'current', 'Minecraft 1.12.2 ve sonrası destekleniyor.',
      'next', 'Yeni kararlı sürümlerde destek matrisini doğrulamak.'
    ),
    jsonb_build_object(
      'id', 'loaders',
      'title', 'Mod yükleyiciler',
      'progress', 100,
      'current', 'Forge, Fabric ve NeoForge destekleniyor.',
      'next', 'Sürüm ve yükleyici eşleşmelerini test etmek.'
    ),
    jsonb_build_object(
      'id', 'curseforge',
      'title', 'CurseForge',
      'progress', 0,
      'current', 'API anahtarı programı kullanan kişi tarafından eklenecek.',
      'next', 'Anahtar doğrulama, arama ve hata akışını tamamlamak.'
    ),
    jsonb_build_object(
      'id', 'release',
      'title', 'Kurulum ve yayın',
      'progress', 0,
      'current', 'Yayın hedefi Şubat 2027.',
      'next', 'Kurulum testlerini, kapalı betayı ve yayın adayını tamamlamak.'
    )
  )
)
on conflict (id) do nothing;

create table if not exists public.modai_admin_login_attempts (
  client_hash text primary key,
  window_started_at timestamptz not null default now(),
  failed_attempts integer not null default 0 check (failed_attempts >= 0),
  blocked_until timestamptz
);

alter table public.modai_admin_login_attempts enable row level security;
revoke all on table public.modai_admin_login_attempts from anon, authenticated;
grant select, insert, update, delete on table public.modai_admin_login_attempts to service_role;

create or replace function public.modai_record_admin_login(
  p_client_hash text,
  p_success boolean
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row public.modai_admin_login_attempts%rowtype;
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_next integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(p_client_hash)::bigint);

  select *
    into v_row
    from public.modai_admin_login_attempts
   where client_hash = p_client_hash
   for update;

  if not found then
    if p_success then
      return query select true, 0;
      return;
    end if;

    insert into public.modai_admin_login_attempts (client_hash, window_started_at, failed_attempts)
    values (p_client_hash, v_now, 1);
    return query select true, 0;
    return;
  end if;

  if v_row.blocked_until is not null and v_row.blocked_until > v_now then
    return query
      select false, pg_catalog.ceil(extract(epoch from (v_row.blocked_until - v_now)))::integer;
    return;
  end if;

  if v_row.window_started_at < v_now - interval '15 minutes' then
    if p_success then
      delete from public.modai_admin_login_attempts where client_hash = p_client_hash;
    else
      update public.modai_admin_login_attempts
         set window_started_at = v_now,
             failed_attempts = 1,
             blocked_until = null
       where client_hash = p_client_hash;
    end if;
    return query select true, 0;
    return;
  end if;

  if p_success then
    delete from public.modai_admin_login_attempts where client_hash = p_client_hash;
    return query select true, 0;
    return;
  end if;

  v_next := v_row.failed_attempts + 1;
  update public.modai_admin_login_attempts
     set failed_attempts = v_next,
         blocked_until = case
           when v_next >= 5 then v_now + interval '15 minutes'
           else null
         end
   where client_hash = p_client_hash;

  if v_next >= 5 then
    return query select false, 900;
  else
    return query select true, 0;
  end if;
end;
$$;

revoke all on function public.modai_record_admin_login(text, boolean) from public, anon, authenticated;
grant execute on function public.modai_record_admin_login(text, boolean) to service_role;
