-- Ficha de treino v5: rode no SQL Editor do Supabase.
-- 1) Escolhas de treino (nível, tempo por treino, ênfase, meta de cardio, semana leve).
alter table public.perfis add column if not exists ajustes jsonb;
-- 2) Repetições na reserva de cada série (0, 1, 2 ou 3 = "3 ou mais"); vazio quando não marcado.
alter table public.registros add column if not exists rir int[];
alter table public.registros drop constraint if exists registros_rir_ok;
alter table public.registros add constraint registros_rir_ok
  check (rir is null or (cardinality(rir) <= 10 and 0 <= all(rir) and 3 >= all(rir)));
