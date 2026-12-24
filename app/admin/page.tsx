import { achievements, competencies, experiences, clients } from "@/lib/portfolio-data";

export default function AdminDashboard() {
  const stats = [["Experiences", experiences.length], ["Achievements", achievements.length], ["Skills", competencies.length], ["Clients", clients.length]];
  return (
    <div><p className="section-kicker">Admin dashboard</p><h1 className="heading mt-3 text-4xl font-semibold">Portfolio overview</h1><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([label, value]) => <article key={String(label)} className="rounded-xl border p-5" style={{ borderColor: "var(--line)" }}><p className="text-3xl font-black text-emerald-500">{value}</p><p className="mt-2 text-sm font-bold">{label}</p></article>)}</div><p className="mt-8 text-sm leading-7" style={{ color: "var(--muted)" }}>Configure Supabase and run the migration to enable live admin CRUD, authentication and media uploads.</p></div>
  );
}
