import { education, memberships, profile } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function AboutPage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">About</p>
      <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_.7fr]">
        <div><h1 className="heading text-5xl font-semibold">Executive judgment, grounded in control.</h1><p className="mt-7 text-lg leading-8" style={{ color: "var(--muted)" }}>{profile.summary}</p></div>
        <AnimatedCard icon="shield" className="p-7"><p className="pr-12 text-xs font-black uppercase tracking-widest text-emerald-500">Core qualifications</p><ul className="mt-5 space-y-4 text-sm">{["Enterprise risk and governance", "IIA-aligned internal audit", "Fraud and AML/CFT compliance", "Microfinance operations", "Executive and Board reporting"].map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />{item}</li>)}</ul></AnimatedCard>
      </div>
      <section className="mt-16"><h2 className="heading text-3xl font-semibold">Education & credentials</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{education.map((item, index) =>       <AnimatedCard key={item.id} icon="graduation" delay={index * 0.06} className="p-6"><p className="pr-12 text-sm font-black text-emerald-500">{item.start_year}{item.end_year ? `–${item.end_year}` : ""}</p><h3 className="mt-3 text-lg font-bold">{item.degree}</h3><p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>{item.institution}</p><p className="mt-4 text-sm font-semibold">{item.cgpa}</p></AnimatedCard>)}</div><p className="mt-8 text-sm" style={{ color: "var(--muted)" }}>{memberships[0].body}</p></section>
    </div>
  );
}
