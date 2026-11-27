-- Foto de perfil: rode no SQL Editor do Supabase (uma vez).
-- A foto é guardada pequena (256x256, JPEG) e só aceita imagem válida.
alter table public.perfis  add column if not exists foto text
  check (foto is null or (char_length(foto) < 200000 and foto ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$'));
alter table public.membros add column if not exists foto text
  check (foto is null or (char_length(foto) < 200000 and foto ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$'));
