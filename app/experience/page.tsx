import { experiences } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function ExperiencePage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Career journey</p><h1 className="heading mt-4 text-5xl font-semibold">Experience across high-accountability organizations</h1>
      <div className="mt-12 border-l pl-6 sm:pl-10" style={{ borderColor: "var(--line)" }}>
        {experiences.map((item) => (
          <div key={item.id} className="relative mb-10"><span className="absolute -left-[32px] top-7 h-3 w-3 rounded-full border-4 border-emerald-500 sm:-left-[48px]" style={{ background: "var(--background)" }} />          <AnimatedCard icon="briefcase" delay={item.sort_order * 0.025} className="p-6 sm:p-8"><div className="flex flex-col gap-3 pr-12 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-sm font-black uppercase tracking-wider text-emerald-500">{item.company}</p><h2 className="heading mt-2 text-2xl font-semibold">{item.role}</h2></div><p className="shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold" style={{ borderColor: "var(--line)" }}>{item.start_date} — {item.is_current ? "Present" : item.end_date}</p></div><ul className="mt-6 grid gap-3 text-sm leading-6" style={{ color: "var(--muted)" }}>{item.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />{bullet}</li>)}</ul></AnimatedCard></div>
        ))}
      </div>
    </div>
  );
}
