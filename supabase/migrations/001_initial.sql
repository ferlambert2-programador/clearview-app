-- Enable UUID extension
create extension if not exists "uuid-ossp";

create table if not exists properties (
  id uuid primary key default uuid_generate_v4(),
  ciudad text not null,
  zona text,
  precio numeric,
  precio_m2 numeric,
  superficie numeric,
  ambientes integer,
  cochera boolean default false,
  estado text default 'activo',
  fuente_url text,
  fuente_origen text default 'mercadolibre',
  fecha_publicacion timestamptz,
  last_seen timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists search_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  objetivo text,
  presupuesto_min numeric,
  presupuesto_max numeric,
  zonas_preferidas text[],
  restricciones text,
  preferencias text,
  created_at timestamptz default now()
);

create table if not exists opportunity_scores (
  id uuid primary key default uuid_generate_v4(),
  property_id uuid references properties(id) on delete cascade,
  search_profile_id uuid references search_profiles(id) on delete cascade,
  score numeric,
  breakdown_json jsonb,
  explicacion text,
  created_at timestamptz default now()
);

create table if not exists favorites (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  property_id uuid references properties(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, property_id)
);

alter table properties enable row level security;
alter table search_profiles enable row level security;
alter table opportunity_scores enable row level security;
alter table favorites enable row level security;

create policy "Properties are viewable by authenticated users" on properties
  for select using (auth.role() = 'authenticated');

create policy "Users manage own search profiles" on search_profiles
  for all using (auth.uid() = user_id);

create policy "Users read own scores" on opportunity_scores
  for select using (
    exists (select 1 from search_profiles sp where sp.id = search_profile_id and sp.user_id = auth.uid())
  );

create policy "Users manage own favorites" on favorites
  for all using (auth.uid() = user_id);
