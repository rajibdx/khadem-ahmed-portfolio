"use client";

import { education, experiences, profile, trainings } from "@/lib/portfolio-data";

export default function CVPage() {
  return (
    <div className="container-shell py-12">
      <div className="no-print mb-8 flex justify-end"><button onClick={() => window.print()} className="h-11 rounded-full bg-emerald-500 px-5 text-sm font-extrabold text-slate-950">Print / Save PDF</button></div>
      <article className="surface rounded-2xl p-6 sm:p-10 print:border-0 print:p-0">
        <header className="border-b pb-8" style={{ borderColor: "var(--line)" }}><p className="section-kicker">Curriculum Vitae</p><h1 className="heading mt-3 text-5xl font-semibold">{profile.name}</h1><p className="mt-3 font-bold text-emerald-500">{profile.title}</p><p className="mt-4 max-w-3xl text-sm leading-7" style={{ color: "var(--muted)" }}>{profile.summary}</p><p className="mt-4 text-sm">{profile.phone} · {profile.email}</p></header>
        <section className="mt-8"><h2 className="text-sm font-black uppercase tracking-widest text-emerald-500">Experience</h2><div className="mt-5 space-y-6">{experiences.map((item) => <div key={item.id}><div className="flex flex-col justify-between sm:flex-row"><p className="font-bold">{item.role}</p><p className="text-sm" style={{ color: "var(--muted)" }}>{item.start_date} — {item.is_current ? "Present" : item.end_date}</p></div><p className="mt-1 text-sm font-semibold">{item.company}</p><ul className="mt-3 space-y-1 text-sm" style={{ color: "var(--muted)" }}>{item.bullets.slice(0, 4).map((bullet) => <li key={bullet}>• {bullet}</li>)}</ul></div>)}</div></section>
        <section className="mt-8 grid gap-8 border-t pt-8 sm:grid-cols-2" style={{ borderColor: "var(--line)" }}><div><h2 className="text-sm font-black uppercase tracking-widest text-emerald-500">Education</h2>{education.map((item) => <div key={item.id} className="mt-4 text-sm"><p className="font-bold">{item.degree}, {item.institution}</p><p style={{ color: "var(--muted)" }}>{item.cgpa}</p></div>)}</div><div><h2 className="text-sm font-black uppercase tracking-widest text-emerald-500">Training</h2>{trainings.map((item) => <p key={item.id} className="mt-4 text-sm"><span className="font-bold">{item.title}</span><br /><span style={{ color: "var(--muted)" }}>{item.provider}</span></p>)}</div></section>
      </article>
    </div>
  );
}
