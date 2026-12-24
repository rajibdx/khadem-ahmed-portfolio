import { profile } from "@/lib/portfolio-data";
import { AnimatedCard } from "@/components/public/animated-card";

export default function ContactPage() {
  return (
    <div className="container-shell py-16">
      <p className="section-kicker">Contact</p><h1 className="heading mt-4 text-5xl font-semibold">Let&apos;s connect</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <div className="space-y-3">
          <AnimatedCard icon="mail" delay={0} className="p-5"><a href={`mailto:${profile.email}`} className="flex items-center gap-4 pr-12"><div><p className="text-xs" style={{ color: "var(--muted)" }}>Email</p><p className="mt-1 font-bold">{profile.email}</p></div></a></AnimatedCard>
          <AnimatedCard icon="phone" delay={0.05} className="p-5"><a href="tel:+881718369284" className="flex items-center gap-4 pr-12"><div><p className="text-xs" style={{ color: "var(--muted)" }}>Phone</p><p className="mt-1 font-bold">{profile.phone}</p></div></a></AnimatedCard>
          <AnimatedCard icon="link" delay={0.1} className="p-5"><a href={profile.linkedin ?? "#"} target="_blank" rel="noreferrer" className="flex items-center gap-4 pr-12"><div><p className="text-xs" style={{ color: "var(--muted)" }}>LinkedIn</p><p className="mt-1 font-bold">View professional profile</p></div></a></AnimatedCard>
        </div>
        <AnimatedCard icon="mail" delay={0.12} className="p-6 sm:p-8">
        <form action="/api/contact" method="post">
          <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-bold">Name<input name="name" required className="h-12 rounded-lg border px-4 outline-none focus:border-emerald-500" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label><label className="grid gap-2 text-sm font-bold">Email<input type="email" name="email" required className="h-12 rounded-lg border px-4 outline-none focus:border-emerald-500" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label></div>
          <label className="mt-5 grid gap-2 text-sm font-bold">Message<textarea name="message" required minLength={10} rows={6} className="rounded-lg border px-4 py-3 outline-none focus:border-emerald-500" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label>
          <button type="submit" className="mt-5 h-12 rounded-full bg-emerald-500 px-6 text-sm font-extrabold text-slate-950">Send message</button>
        </form>
        </AnimatedCard>
      </div>
    </div>
  );
}
