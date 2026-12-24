import { achievements } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function AchievementsPage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Achievements</p><h1 className="heading mt-4 max-w-3xl text-5xl font-semibold">Measurable impact across governance and operations</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2">{achievements.map((item, index) =>       <AnimatedCard key={item.id} icon="award" delay={index * 0.06} className="p-7"><p className="pr-12 text-sm font-black text-emerald-500">{item.metric}</p><h2 className="heading mt-4 text-2xl font-semibold">{item.title}</h2><p className="mt-3 text-sm leading-7" style={{ color: "var(--muted)" }}>{item.description}</p></AnimatedCard>)}</div>
    </div>
  );
}
