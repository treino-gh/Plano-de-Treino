-- Ficha de treino v5: rode no SQL Editor do Supabase.
-- 1) Escolhas de treino (nível, tempo por treino, ênfase, meta de cardio, semana leve).
alter table public.perfis add column if not exists ajustes jsonb;
-- 2) Repetições na reserva de cada série (0, 1, 2 ou 3 = "3 ou mais"); vazio quando não marcado.
alter table public.registros add column if not exists rir int[];
alter table public.registros drop constraint if exists registros_rir_ok;
alter table public.registros add constraint registros_rir_ok
  check (rir is null or (cardinality(rir) <= 10 and 0 <= all(rir) and 3 >= all(rir)));

-- 3) Excluir conta: apaga o usuário logado e, em cascata, perfil, registros, pesagens, grupos e participações.
create or replace function public.excluir_conta() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'sem sessao'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.excluir_conta() from public, anon;
grant execute on function public.excluir_conta() to authenticated;
