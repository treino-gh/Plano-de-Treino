-- Grupos de treino: rode este arquivo inteiro no SQL Editor do Supabase (uma vez).
-- Quem está num grupo vê só nome, dias treinados na semana, sequência e treinos em 30 dias dos outros membros.
-- Cargas, peso, perfil e dieta continuam visíveis só pro próprio usuário.

create table if not exists public.grupos (
  id        uuid primary key default gen_random_uuid(),
  nome      text not null check (char_length(nome) between 1 and 40),
  codigo    text not null unique check (codigo ~ '^[A-Z0-9]{6}$'),
  dono      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  criado_em timestamptz not null default now()
);

create table if not exists public.membros (
  grupo_id      uuid not null references public.grupos(id) on delete cascade,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome          text not null check (char_length(nome) between 1 and 30),
  semana        date,
  dias_semana   int  not null default 0 check (dias_semana between 0 and 7),
  meta_semana   int  not null default 0 check (meta_semana between 0 and 7),
  sequencia     int  not null default 0 check (sequencia between 0 and 1000),
  treinos_mes   int  not null default 0 check (treinos_mes between 0 and 31),
  atualizado_em timestamptz not null default now(),
  primary key (grupo_id, user_id)
);
create index if not exists membros_user on public.membros (user_id);

alter table public.grupos  enable row level security;
alter table public.membros enable row level security;

-- Verifica se o usuário logado participa do grupo (evita recursão nas regras).
create or replace function public.eh_membro(g uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.membros where grupo_id = g and user_id = auth.uid());
$$;

drop policy if exists "ver grupos"   on public.grupos;
drop policy if exists "criar grupo"  on public.grupos;
drop policy if exists "dono apaga"   on public.grupos;
create policy "ver grupos"  on public.grupos for select to authenticated using (dono = auth.uid() or public.eh_membro(id));
create policy "criar grupo" on public.grupos for insert to authenticated with check (dono = auth.uid());
create policy "dono apaga"  on public.grupos for delete to authenticated using (dono = auth.uid());

drop policy if exists "ver membros"      on public.membros;
drop policy if exists "dono entra"       on public.membros;
drop policy if exists "atualizar o seu"  on public.membros;
drop policy if exists "sair"             on public.membros;
create policy "ver membros"     on public.membros for select to authenticated using (public.eh_membro(grupo_id));
create policy "dono entra"      on public.membros for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.grupos g where g.id = grupo_id and g.dono = auth.uid()));
create policy "atualizar o seu" on public.membros for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "sair"            on public.membros for delete to authenticated
  using (user_id = auth.uid() or exists (select 1 from public.grupos g where g.id = grupo_id and g.dono = auth.uid()));

-- Entrar num grupo pelo código (sem precisar enxergar o grupo antes).
create or replace function public.entrar_grupo(p_codigo text, p_nome text) returns uuid
language plpgsql security definer set search_path = public as $$
declare g uuid;
begin
  if auth.uid() is null then raise exception 'precisa estar logado'; end if;
  select id into g from public.grupos where codigo = upper(trim(p_codigo));
  if g is null then raise exception 'codigo invalido'; end if;
  insert into public.membros (grupo_id, user_id, nome)
  values (g, auth.uid(), left(coalesce(nullif(trim(p_nome), ''), 'Atleta'), 30))
  on conflict (grupo_id, user_id) do nothing;
  return g;
end $$;

revoke all on function public.entrar_grupo(text, text) from public, anon;
grant execute on function public.entrar_grupo(text, text) to authenticated;
revoke all on function public.eh_membro(uuid) from public, anon;
grant execute on function public.eh_membro(uuid) to authenticated;
grant select, insert, delete         on public.grupos  to authenticated;
grant select, insert, update, delete on public.membros to authenticated;
