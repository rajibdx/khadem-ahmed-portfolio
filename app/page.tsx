import Link from "next/link";
import Script from "next/script";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { achievements, profile } from "@/lib/portfolio-data";
import { HomeHero } from "@/components/public/home-hero";

export default function Home() {
  return (
    <>
      <HomeHero initialProfile={profile} />
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="container-shell grid grid-cols-2 divide-x divide-[var(--line)] py-8 md:grid-cols-4">
          {[["15+", "Years of experience"], ["4,500+", "People led"], ["3", "Core sectors"], ["20+", "Organizations audited"]].map(([value, label]) => (
            <div key={label} className="px-4 text-center first:pl-0 md:px-8"><p className="heading text-3xl font-semibold text-emerald-500">{value}</p><p className="mt-1 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--muted)" }}>{label}</p></div>
          ))}
        </div>
      </section>
      <section className="py-20">
        <div className="container-shell">
          <div className="flex items-end justify-between"><div><p className="section-kicker">Selected impact</p><h2 className="heading mt-3 text-4xl font-semibold">Leadership in action</h2></div><Link href="/achievements" className="hidden items-center gap-2 text-sm font-bold text-emerald-500 sm:flex">View all <ArrowRight size={16} /></Link></div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievements.slice(0, 6).map((item) => (
              <article key={item.id} className="surface rounded-2xl p-6 transition hover:-translate-y-1 hover:border-emerald-500/50"><ShieldCheck size={22} className="text-emerald-500" /><p className="mt-6 text-xs font-black uppercase tracking-widest text-emerald-500">{item.metric}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>{item.description}</p></article>
            ))}
          </div>
        </div>
      </section>
      <Script src="https://cdn.aidesigner.ai/effects/runtime/v1.js" strategy="afterInteractive" />
    </>
  );
}
