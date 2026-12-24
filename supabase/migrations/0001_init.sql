create table if not exists profiles (
  id int primary key default 1,
  name text not null,
  title text not null,
  tagline text,
  summary text,
  email text,
  phone text,
  linkedin text,
  photo_url text,
  cv_pdf_url text,
  updated_at timestamptz default now(),
  constraint single_row check (id = 1)
);

create table if not exists experiences (
  id bigserial primary key, company text not null, role text not null, start_date text not null,
  end_date text, is_current boolean default false, location text, bullets text[] default '{}', sort_order int default 0
);
create table if not exists achievements (
  id bigserial primary key, title text not null, description text, metric text, icon text, sort_order int default 0
);
create table if not exists competencies (
  id bigserial primary key, title text not null, description text, icon text, sort_order int default 0
);
create table if not exists education (
  id bigserial primary key, institution text not null, degree text not null, field text,
  start_year text, end_year text, cgpa text, note text, sort_order int default 0
);
create table if not exists trainings (
  id bigserial primary key, title text not null, provider text, note text, sort_order int default 0
);
create table if not exists memberships (
  id bigserial primary key, body text not null, sort_order int default 0
);
create table if not exists clients (
  id bigserial primary key, name text not null, service_type text not null, sort_order int default 0
);

alter table profiles enable row level security;
alter table experiences enable row level security;
alter table achievements enable row level security;
alter table competencies enable row level security;
alter table education enable row level security;
alter table trainings enable row level security;
alter table memberships enable row level security;
alter table clients enable row level security;

create policy "public read profiles" on profiles for select using (true);
create policy "auth write profiles" on profiles for all using (auth.role() = 'authenticated');
create policy "public read experiences" on experiences for select using (true);
create policy "auth write experiences" on experiences for all using (auth.role() = 'authenticated');
create policy "public read achievements" on achievements for select using (true);
create policy "auth write achievements" on achievements for all using (auth.role() = 'authenticated');
create policy "public read competencies" on competencies for select using (true);
create policy "auth write competencies" on competencies for all using (auth.role() = 'authenticated');
create policy "public read education" on education for select using (true);
create policy "auth write education" on education for all using (auth.role() = 'authenticated');
create policy "public read trainings" on trainings for select using (true);
create policy "auth write trainings" on trainings for all using (auth.role() = 'authenticated');
create policy "public read memberships" on memberships for select using (true);
create policy "auth write memberships" on memberships for all using (auth.role() = 'authenticated');
create policy "public read clients" on clients for select using (true);
create policy "auth write clients" on clients for all using (auth.role() = 'authenticated');

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

create policy "public read portfolio media" on storage.objects
for select using (bucket_id = 'portfolio-media');
create policy "auth upload portfolio media" on storage.objects
for insert to authenticated with check (bucket_id = 'portfolio-media');
create policy "auth update portfolio media" on storage.objects
for update to authenticated using (bucket_id = 'portfolio-media');
create policy "auth delete portfolio media" on storage.objects
for delete to authenticated using (bucket_id = 'portfolio-media');

insert into profiles (id, name, title, tagline, summary, email, phone, linkedin)
values (1, 'Khadem Ahmed', 'Joint Director & Head of Risk Management Services',
'Senior risk, audit & compliance leader with 15+ years across microfinance, banking, financial services & development organizations.',
'Senior risk, audit, and compliance leader with 15+ years of experience across microfinance, banking, financial services, and development organizations.',
'khadem.ahmed@gmail.com', '+88 1718-369284', 'https://www.linkedin.com/in/khadem-ahmed/')
on conflict (id) do nothing;

insert into achievements (title, description, metric, icon, sort_order) values
('Risk Management Framework', 'Developed and deployed the enterprise Risk Management Framework for Shakti Foundation.', 'Enterprise-wide', 'shield', 1),
('IIA-Aligned Audit Restructuring', 'Restructured ICLD and audit processes in line with IIA standards.', 'IIA standards', 'check', 2),
('Employee Safeguarding Structure', 'Designed the organization-wide Employee Safeguarding Structure.', 'Org-wide', 'users', 3),
('AUDIT PERFORMANCE RATING', 'Built a system for evaluating audit and compliance outcomes at BRAC.', 'APR model', 'chart', 4),
('Large-Scale Team Leadership', 'Leading teams across microfinance, finance operations, treasury and support functions.', '4,500+', 'users', 5);
