-- Ficha de treino: rode este arquivo inteiro no SQL Editor do Supabase.
-- Cada usuário só consegue ler e alterar os próprios dados (Row Level Security).

create table if not exists public.perfis (
  user_id      uuid primary key references auth.users(id) on delete cascade,
  nome         text check (char_length(nome) <= 60),
  sexo         text check (sexo in ('m','f')),
  idade        int  check (idade between 10 and 100),
  altura_cm    int  check (altura_cm between 100 and 250),
  peso_kg      numeric(5,1) check (peso_kg between 20 and 300),
  objetivo     text not null default 'ganhar' check (objetivo in ('ganhar','manter','perder')),
  plano        jsonb,
  atualizado_em timestamptz not null default now()
);

create table if not exists public.registros (
  id        uuid primary key default gen_random_uuid(),
  user_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data      date not null,
  ex        text not null check (char_length(ex) <= 48),
  nome      text not null check (char_length(nome) <= 60),
  kg        numeric(6,2) not null check (kg >= 0 and kg < 1000),
  reps      int[] not null check (cardinality(reps) between 1 and 10),
  criado_em timestamptz not null default now()
);
create index if not exists registros_user_data on public.registros (user_id, data);

create table if not exists public.pesagens (
  id        uuid primary key default gen_random_uuid(),
  user_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data      date not null,
  kg        numeric(5,1) not null check (kg between 20 and 300),
  criado_em timestamptz not null default now()
);
create index if not exists pesagens_user_data on public.pesagens (user_id, data);

alter table public.perfis    enable row level security;
alter table public.registros enable row level security;
alter table public.pesagens  enable row level security;

drop policy if exists "perfil proprio" on public.perfis;
create policy "perfil proprio" on public.perfis
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "registros proprios" on public.registros;
create policy "registros proprios" on public.registros
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "pesagens proprias" on public.pesagens;
create policy "pesagens proprias" on public.pesagens
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Permissões: só usuários logados acessam as tabelas (e o RLS acima limita aos próprios dados).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.perfis    to authenticated;
grant select, insert, update, delete on public.registros to authenticated;
grant select, insert, update, delete on public.pesagens  to authenticated;

-- Preferências da dieta (restrições, alergias, alimentos que não gosta, refeições por dia).
alter table public.perfis add column if not exists dieta jsonb;
