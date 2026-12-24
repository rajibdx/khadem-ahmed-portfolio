drop policy if exists "auth write profiles" on public.profiles;
drop policy if exists "auth write experiences" on public.experiences;
drop policy if exists "auth write achievements" on public.achievements;
drop policy if exists "auth write competencies" on public.competencies;
drop policy if exists "auth write education" on public.education;
drop policy if exists "auth write trainings" on public.trainings;
drop policy if exists "auth write memberships" on public.memberships;
drop policy if exists "auth write clients" on public.clients;

create policy "Khadem admin write profiles" on public.profiles
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write experiences" on public.experiences
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write achievements" on public.achievements
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write competencies" on public.competencies
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write education" on public.education
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write trainings" on public.trainings
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write memberships" on public.memberships
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

create policy "Khadem admin write clients" on public.clients
for all to authenticated
using ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com')
with check ((auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com');

drop policy if exists "auth upload portfolio media" on storage.objects;
drop policy if exists "auth update portfolio media" on storage.objects;
drop policy if exists "auth delete portfolio media" on storage.objects;

create policy "Khadem admin upload portfolio media" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com'
);

create policy "Khadem admin update portfolio media" on storage.objects
for update to authenticated
using (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com'
)
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com'
);

create policy "Khadem admin delete portfolio media" on storage.objects
for delete to authenticated
using (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') = 'khadem.ahmed@gmail.com'
);
