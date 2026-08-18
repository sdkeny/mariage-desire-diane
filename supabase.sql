-- =====================================================================
--  Mariage Désiré & Diane — table des confirmations de présence
--  À coller dans Supabase → SQL Editor → New query → Run
-- =====================================================================

create table if not exists public.rsvp (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  nom             text not null,
  mairie          text,
  benediction     text,
  reception       text,
  invite_par      text,
  accompagne      text,
  nombre          text,
  accompagnateurs text,
  message         text
);

-- Sécurité au niveau des lignes : personne ne peut lire la table
-- avec la clé publique du site.
alter table public.rsvp enable row level security;

-- Les invités (clé "anon", celle du site) peuvent UNIQUEMENT ajouter
-- une réponse. Ils ne peuvent ni lire, ni modifier, ni supprimer.
drop policy if exists "invites peuvent repondre" on public.rsvp;
create policy "invites peuvent repondre"
  on public.rsvp
  for insert
  to anon
  with check (
    char_length(coalesce(nom, '')) between 1 and 120
    and char_length(coalesce(accompagnateurs, '')) <= 300
    and char_length(coalesce(message, '')) <= 1000
  );

-- Pour lire les réponses :
--   • soit le tableau de bord Supabase (Table Editor → rsvp),
--   • soit la page admin.html du site, avec la clé service_role
--     (Project Settings → API → service_role). Cette clé contourne RLS :
--     ne la mettez JAMAIS dans config.js ni sur GitHub.

create index if not exists rsvp_created_at_idx on public.rsvp (created_at desc);
