drop policy if exists "Portfolio admin write profiles" on public.profiles;
drop policy if exists "Portfolio admin write experiences" on public.experiences;
drop policy if exists "Portfolio admin write achievements" on public.achievements;
drop policy if exists "Portfolio admin write competencies" on public.competencies;
drop policy if exists "Portfolio admin write education" on public.education;
drop policy if exists "Portfolio admin write trainings" on public.trainings;
drop policy if exists "Portfolio admin write memberships" on public.memberships;
drop policy if exists "Portfolio admin write clients" on public.clients;

create policy "Portfolio admin write profiles" on public.profiles
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write experiences" on public.experiences
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write achievements" on public.achievements
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write competencies" on public.competencies
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write education" on public.education
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write trainings" on public.trainings
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write memberships" on public.memberships
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

create policy "Portfolio admin write clients" on public.clients
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true')
with check ((auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true');

drop policy if exists "Portfolio admin upload portfolio media" on storage.objects;
drop policy if exists "Portfolio admin update portfolio media" on storage.objects;
drop policy if exists "Portfolio admin delete portfolio media" on storage.objects;

create policy "Portfolio admin upload portfolio media" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true'
);

create policy "Portfolio admin update portfolio media" on storage.objects
for update to authenticated
using (
  bucket_id = 'portfolio-media'
  and (auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true'
)
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true'
);

create policy "Portfolio admin delete portfolio media" on storage.objects
for delete to authenticated
using (
  bucket_id = 'portfolio-media'
  and (auth.jwt() -> 'app_metadata' ->> 'portfolio_admin') = 'true'
);
