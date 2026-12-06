-- Safe Cat database
-- Paste this whole file into Supabase: SQL Editor -> New query -> Run.
-- Safe to run once on a new project.

-- ============ PROFILES (one per user) ============
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  city text check (city in ('Qatif', 'Dammam', 'Khobar')),
  roles text[] not null default '{}',      -- 'owner', 'host', 'adopter'
  photo_url text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- Create a profile automatically when someone signs up.
-- Roles and city come from the sign-up form (user metadata).
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, name, city, roles)
  values (
    new.id,
    new.raw_user_meta_data ->> 'name',
    new.raw_user_meta_data ->> 'city',
    coalesce(
      array(select jsonb_array_elements_text(new.raw_user_meta_data -> 'roles')),
      '{}'
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============ CATS ============
create table public.cats (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  age_months int not null check (age_months >= 0),  -- under 12 = kitten
  gender text check (gender in ('Female', 'Male')),
  city text check (city in ('Qatif', 'Dammam', 'Khobar')),
  photos text[] not null default '{}',
  tags text[] not null default '{}',               -- Vaccinated, Litter trained...
  about text,
  for_adoption boolean not null default false,
  ad_fee_paid boolean not null default false,      -- 50 SR ad fee
  created_at timestamptz not null default now()
);

-- ============ HOST LISTINGS ============
create table public.host_listings (
  id uuid primary key default gen_random_uuid(),
  host_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  city text not null check (city in ('Qatif', 'Dammam', 'Khobar')),
  price_per_night int not null check (price_per_night > 0),
  max_cats int not null default 1,
  about text,
  details text[] not null default '{}',
  rules text,
  home_photos text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============ BOOKINGS ============
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.host_listings (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  cat_ids uuid[] not null,
  start_date date not null,
  end_date date not null check (end_date > start_date),
  nights_price int not null,             -- price per night x nights
  safe_cat_fee int not null default 5,   -- 5 SR per booking
  status text not null default 'requested'
    check (status in ('requested', 'accepted', 'declined', 'active', 'done', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

-- ============ ADOPTION REQUESTS ============
create table public.adoption_requests (
  id uuid primary key default gen_random_uuid(),
  cat_id uuid not null references public.cats (id) on delete cascade,
  adopter_id uuid not null references public.profiles (id) on delete cascade,
  answers jsonb not null default '{}',   -- home type, other pets, experience
  status text not null default 'requested'
    check (status in ('requested', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  unique (cat_id, adopter_id)
);

-- ============ ROW LEVEL SECURITY ============
-- Without these rules, nobody can read or write anything from the app.
alter table public.profiles enable row level security;
alter table public.cats enable row level security;
alter table public.host_listings enable row level security;
alter table public.bookings enable row level security;
alter table public.adoption_requests enable row level security;

-- Profiles: signed-in users can see profiles; you can only edit your own.
create policy "profiles readable by signed-in users" on public.profiles
  for select to authenticated using (true);
create policy "update own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = id);

-- Cats: everyone signed in can see cats up for adoption; owners manage their own cats.
create policy "see adoptable cats or own cats" on public.cats
  for select to authenticated using (for_adoption or owner_id = (select auth.uid()));
create policy "add own cats" on public.cats
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "edit own cats" on public.cats
  for update to authenticated using (owner_id = (select auth.uid()));
create policy "delete own cats" on public.cats
  for delete to authenticated using (owner_id = (select auth.uid()));

-- Host listings: anyone signed in can browse active listings; hosts manage their own.
create policy "browse listings" on public.host_listings
  for select to authenticated using (active or host_id = (select auth.uid()));
create policy "add own listing" on public.host_listings
  for insert to authenticated with check (host_id = (select auth.uid()));
create policy "edit own listing" on public.host_listings
  for update to authenticated using (host_id = (select auth.uid()));

-- Bookings: the owner and the host can see a booking.
create policy "see own bookings" on public.bookings
  for select to authenticated using (
    owner_id = (select auth.uid())
    or exists (select 1 from public.host_listings l where l.id = listing_id and l.host_id = (select auth.uid()))
  );
create policy "owners request bookings" on public.bookings
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "owner or host update booking" on public.bookings
  for update to authenticated using (
    owner_id = (select auth.uid())
    or exists (select 1 from public.host_listings l where l.id = listing_id and l.host_id = (select auth.uid()))
  );

-- Adoption requests: the adopter and the cat's lister can see them.
create policy "see own adoption requests" on public.adoption_requests
  for select to authenticated using (
    adopter_id = (select auth.uid())
    or exists (select 1 from public.cats c where c.id = cat_id and c.owner_id = (select auth.uid()))
  );
create policy "adopters send requests" on public.adoption_requests
  for insert to authenticated with check (adopter_id = (select auth.uid()));
create policy "lister answers requests" on public.adoption_requests
  for update to authenticated using (
    exists (select 1 from public.cats c where c.id = cat_id and c.owner_id = (select auth.uid()))
  );

-- ============ PHOTO STORAGE ============
-- One public bucket for cat and home photos. Each user uploads into a folder named with their user id.
insert into storage.buckets (id, name, public) values ('photos', 'photos', true);

create policy "anyone can view photos" on storage.objects
  for select using (bucket_id = 'photos');
create policy "upload into own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "delete own photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
