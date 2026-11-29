-- Barbare : classement multijoueur (Supabase, offre gratuite)
-- À exécuter une seule fois dans le SQL Editor du projet. Sert à tous les jeux Barbare (une ligne par joueur et par cours).
-- La table n'est jamais lisible directement : on passe par deux fonctions.
--   submit_score : crée ou met à jour le score d'un joueur (protégé par un secret propre au joueur)
--   get_board    : renvoie le classement d'un cours, sans les secrets

create table if not exists public.barbare_scores (
  course      text not null check (char_length(course) between 1 and 60),
  player      uuid not null,
  secret_hash text not null,
  pseudo      text not null check (char_length(pseudo) between 2 and 20),
  xp          integer not null default 0 check (xp between 0 and 10000000),
  mastery     integer not null default 0 check (mastery between 0 and 100),
  chapters    integer not null default 0 check (chapters between 0 and 500),
  diff        text not null default '' check (char_length(diff) <= 20),
  tempo       text not null default '' check (char_length(tempo) <= 20),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (course, player)
);

alter table public.barbare_scores enable row level security;
revoke all on public.barbare_scores from anon, authenticated;

create or replace function public.submit_score(
  p_course text, p_player uuid, p_secret text, p_pseudo text,
  p_xp integer, p_mastery integer, p_chapters integer, p_diff text, p_tempo text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hash text := md5(coalesce(p_secret, ''));
  v_old  text;
  v_pseudo text := left(btrim(regexp_replace(coalesce(p_pseudo, ''), '[[:cntrl:]<>]', '', 'g')), 20);
begin
  if char_length(coalesce(p_secret, '')) < 16 then raise exception 'secret invalide'; end if;
  if char_length(v_pseudo) < 2 then raise exception 'pseudo trop court'; end if;
  select secret_hash into v_old from barbare_scores where course = p_course and player = p_player;
  if v_old is null then
    insert into barbare_scores(course, player, secret_hash, pseudo, xp, mastery, chapters, diff, tempo)
    values (p_course, p_player, v_hash, v_pseudo, greatest(p_xp, 0), least(greatest(p_mastery, 0), 100), greatest(p_chapters, 0), left(coalesce(p_diff, ''), 20), left(coalesce(p_tempo, ''), 20));
  elsif v_old = v_hash then
    update barbare_scores set pseudo = v_pseudo, xp = greatest(p_xp, 0), mastery = least(greatest(p_mastery, 0), 100),
      chapters = greatest(p_chapters, 0), diff = left(coalesce(p_diff, ''), 20), tempo = left(coalesce(p_tempo, ''), 20), updated_at = now()
    where course = p_course and player = p_player;
  else
    raise exception 'joueur non autorisé';
  end if;
end;
$$;

create or replace function public.get_board(p_course text)
returns table(player uuid, pseudo text, xp integer, mastery integer, chapters integer, diff text, tempo text, updated_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select player, pseudo, xp, mastery, chapters, diff, tempo, updated_at
  from barbare_scores where course = p_course
  order by xp desc, mastery desc, updated_at asc
  limit 200;
$$;

revoke all on function public.submit_score(text, uuid, text, text, integer, integer, integer, text, text) from public;
revoke all on function public.get_board(text) from public;
grant execute on function public.submit_score(text, uuid, text, text, integer, integer, integer, text, text) to anon, authenticated;
grant execute on function public.get_board(text) to anon, authenticated;
