import Link from "next/link";
import Script from "next/script";
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { achievements, profile } from "@/lib/portfolio-data";
import { ConversationButton } from "@/components/public/conversation-button";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--line)" }}>
        <div
          data-aifx="aurora-flow"
          data-aifx-colors="#17e8a8,#2fc3f2,#9a6cf8"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-30"
        />
        <div className="container-shell relative z-10 grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="section-kicker">Executive Profile · Dhaka, Bangladesh</p>
            <h1 className="heading mt-5 max-w-4xl text-5xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              Risk leadership.<br /><span style={{ color: "var(--accent)" }}>Built for trust.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8" style={{ color: "var(--muted)" }}>{profile.tagline}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/cv" className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"><Download size={18} /> View CV</Link>
              <ConversationButton href="/contact">Start a conversation</ConversationButton>
            </div>
          </div>
          <div className="surface relative mx-auto aspect-[4/5] w-full max-w-[390px] overflow-hidden rounded-[32px] p-5">
            <div className="grid h-full place-items-center rounded-[24px] border" style={{ borderColor: "var(--line)", background: "linear-gradient(145deg, rgba(16,185,129,.12), transparent)" }}>
              <div className="text-center">
                <div className="mx-auto grid h-32 w-32 place-items-center rounded-full border-8 border-emerald-500/20 bg-emerald-500 text-5xl font-black text-slate-950">KA</div>
                <p className="heading mt-6 text-2xl font-semibold">{profile.name}</p>
                <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>Risk · Audit · Compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>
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
