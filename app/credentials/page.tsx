import { education, memberships, trainings } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function CredentialsPage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Credentials</p><h1 className="heading mt-4 text-5xl font-semibold">Education, membership and professional development</h1>
      <section className="mt-10"><h2 className="text-xl font-bold">Education</h2><div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{education.map((item, index) =>       <AnimatedCard key={item.id} icon="graduation" delay={index * 0.06} className="p-6"><p className="pr-12 text-sm font-black text-emerald-500">{item.degree}</p><h3 className="mt-3 font-bold">{item.institution}</h3><p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>{item.field}</p><p className="mt-4 text-sm">{item.cgpa}</p>{item.note && <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>{item.note}</p>}</AnimatedCard>)}</div></section>
      <section className="mt-12 grid gap-8 md:grid-cols-2"><div><h2 className="text-xl font-bold">Training</h2><div className="mt-5 space-y-3">{trainings.map((item, index) => <AnimatedCard key={item.id} icon="presentation" delay={index * 0.05} className="p-5"><h3 className="pr-12 font-bold">{item.title}</h3><p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{item.provider}</p>{item.note && <p className="mt-2 text-xs text-emerald-500">{item.note}</p>}</AnimatedCard>)}</div></div><div><h2 className="text-xl font-bold">Professional membership</h2><div className="mt-5">{memberships.map((item, index) => <AnimatedCard key={item.id} icon="badge" delay={index * 0.05} className="p-5"><p className="pr-12 font-bold">{item.body}</p></AnimatedCard>)}</div></div></section>
    </div>
  );
}
