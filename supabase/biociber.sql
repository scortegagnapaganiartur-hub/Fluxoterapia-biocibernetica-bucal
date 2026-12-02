-- ============================================================================
-- Biociber — nuvem (projeto Supabase PRÓPRIO, separado do Consult.rio)
-- Rodar uma vez no SQL Editor do projeto novo.
--
-- Cada terapeuta só enxerga os próprios dados (Row Level Security).
-- Fotos ficam num bucket PRIVADO, numa pasta com o id do usuário.
-- ============================================================================

create table if not exists public.biociber_estado (
  user_id uuid primary key references auth.users (id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);

alter table public.biociber_estado enable row level security;

drop policy if exists "dono_le" on public.biociber_estado;
drop policy if exists "dono_insere" on public.biociber_estado;
drop policy if exists "dono_atualiza" on public.biociber_estado;
drop policy if exists "dono_apaga" on public.biociber_estado;

create policy "dono_le" on public.biociber_estado
  for select using (auth.uid() = user_id);
create policy "dono_insere" on public.biociber_estado
  for insert with check (auth.uid() = user_id);
create policy "dono_atualiza" on public.biociber_estado
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "dono_apaga" on public.biociber_estado
  for delete using (auth.uid() = user_id);

-- Bucket privado para as fotos
insert into storage.buckets (id, name, public)
values ('biociber-fotos', 'biociber-fotos', false)
on conflict (id) do update set public = false;

drop policy if exists "biociber_fotos_le" on storage.objects;
drop policy if exists "biociber_fotos_insere" on storage.objects;
drop policy if exists "biociber_fotos_atualiza" on storage.objects;
drop policy if exists "biociber_fotos_apaga" on storage.objects;

create policy "biociber_fotos_le" on storage.objects
  for select using (bucket_id = 'biociber-fotos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "biociber_fotos_insere" on storage.objects
  for insert with check (bucket_id = 'biociber-fotos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "biociber_fotos_atualiza" on storage.objects
  for update using (bucket_id = 'biociber-fotos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "biociber_fotos_apaga" on storage.objects
  for delete using (bucket_id = 'biociber-fotos' and (storage.foldername(name))[1] = auth.uid()::text);
