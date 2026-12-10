-- =========================================================
-- TABAX — Assistant IA « Demander à TABAX » : quota par utilisateur
-- À exécuter une fois dans Supabase > SQL Editor (après supabase_schema.sql).
-- =========================================================

create table if not exists public.ia_usage (
  user_id uuid not null references public.membres(user_id) on delete cascade,
  jour date not null default current_date,
  questions int not null default 0,
  primary key (user_id, jour)
);
alter table public.ia_usage enable row level security;
revoke all on public.ia_usage from anon, authenticated;

drop policy if exists ia_usage_admin on public.ia_usage;
create policy ia_usage_admin on public.ia_usage for select to authenticated using (public.est_admin());
grant select on public.ia_usage to authenticated;

-- Compte une question pour l'utilisateur connecté et dit s'il a encore droit.
-- Seuls les membres validés (actif) y ont accès. Renvoie le nombre de questions
-- du jour, ou -1 si le membre n'est pas validé, ou -2 si le quota est atteint.
create or replace function public.ia_consommer(limite int) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not exists (select 1 from public.membres where user_id = auth.uid() and actif) then
    return -1;
  end if;
  insert into public.ia_usage (user_id, jour, questions) values (auth.uid(), current_date, 0)
    on conflict (user_id, jour) do nothing;
  select questions into n from public.ia_usage where user_id = auth.uid() and jour = current_date for update;
  if n >= limite then
    return -2;
  end if;
  update public.ia_usage set questions = questions + 1 where user_id = auth.uid() and jour = current_date;
  return n + 1;
end $$;
revoke all on function public.ia_consommer(int) from public, anon;
grant execute on function public.ia_consommer(int) to authenticated;
