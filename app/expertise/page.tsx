import { competencies } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function ExpertisePage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Expertise</p><h1 className="heading mt-4 max-w-3xl text-5xl font-semibold">Capabilities designed for complex organizations</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2">{competencies.map((item, index) =>       <AnimatedCard key={item.id} icon="shield" delay={index * 0.06} className="p-7"><span className="pr-12 text-sm font-black text-emerald-500">0{index + 1}</span><h2 className="mt-5 text-xl font-bold">{item.title}</h2><p className="mt-3 text-sm leading-7" style={{ color: "var(--muted)" }}>{item.description}</p></AnimatedCard>)}</div>
    </div>
  );
}
