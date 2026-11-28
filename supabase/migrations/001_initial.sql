create type public.application_status as enum ('pending', 'approved', 'rejected');
create type public.content_status as enum ('draft', 'published');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'member',
  created_at timestamptz not null default now()
);

create table public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  registration_number text not null,
  academic_programme text not null,
  year_of_study text not null,
  email text not null,
  phone text,
  reason_for_joining text,
  interests text,
  status public.application_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date date not null,
  event_time time,
  venue text,
  category text,
  cover_image text,
  status text not null default 'Upcoming',
  registration_link text,
  publish_status public.content_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  objectives text,
  description text,
  contributors text[],
  progress_status text,
  cover_image text,
  publish_status public.content_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.executive_committee (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  position text not null,
  biography text,
  photograph text,
  contact text,
  display_order integer not null default 0
);

create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  category text,
  image_path text not null,
  created_at timestamptz not null default now()
);

create table public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  description text,
  file_path text,
  external_url text,
  published_at timestamptz not null default now()
);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  publish_status public.content_status not null default 'draft',
  published_at timestamptz
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.membership_applications enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.executive_committee enable row level security;
alter table public.gallery enable row level security;
alter table public.resources enable row level security;
alter table public.announcements enable row level security;
alter table public.contact_messages enable row level security;

create function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'administrator'
  );
$$;

create policy "Public can read published events" on public.events
  for select using (publish_status = 'published');
create policy "Public can read published projects" on public.projects
  for select using (publish_status = 'published');
create policy "Public can read committee" on public.executive_committee for select using (true);
create policy "Public can read gallery" on public.gallery for select using (true);
create policy "Public can read resources" on public.resources for select using (true);
create policy "Public can read announcements" on public.announcements
  for select using (publish_status = 'published');

create policy "Anyone can submit membership applications" on public.membership_applications
  for insert with check (true);
create policy "Admins manage membership applications" on public.membership_applications
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Anyone can submit contact messages" on public.contact_messages
  for insert with check (true);
create policy "Admins read contact messages" on public.contact_messages
  for select using (public.is_admin());

create policy "Admins manage events" on public.events
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage projects" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage committee" on public.executive_committee
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage gallery" on public.gallery
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage resources" on public.resources
  for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage announcements" on public.announcements
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Users read own profile" on public.profiles
  for select using (id = auth.uid());
create policy "Admins manage profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values
  ('club-media', 'club-media', true),
  ('club-resources', 'club-resources', false);

create policy "Public can read club media" on storage.objects
  for select using (bucket_id = 'club-media');
create policy "Admins manage club media" on storage.objects
  for all using (bucket_id = 'club-media' and public.is_admin())
  with check (bucket_id = 'club-media' and public.is_admin());
create policy "Admins manage club resources" on storage.objects
  for all using (bucket_id = 'club-resources' and public.is_admin())
  with check (bucket_id = 'club-resources' and public.is_admin());
