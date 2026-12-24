"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const links = [
  ["Dashboard", "/admin"],
  ["Profile", "/admin/profile"],
  ["Experience", "/admin/experience"],
  ["Achievements", "/admin/achievements"],
  ["Education", "/admin/education"],
  ["Skills", "/admin/skills"],
  ["Clients", "/admin/clients"],
  ["Media", "/admin/media"],
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  useEffect(() => {
    if (pathname === "/admin/login" || !configured) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/admin/login");
      } else {
        setReady(true);
      }
    });
  }, [configured, pathname, router]);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (!configured) {
    return (
      <div className="container-shell py-16">
        <div className="surface mx-auto max-w-2xl rounded-2xl p-8">
          <p className="section-kicker">Setup required</p>
          <h1 className="heading mt-3 text-3xl font-semibold">Supabase is not configured</h1>
          <p className="mt-4 text-sm leading-7" style={{ color: "var(--muted)" }}>
            Add the Supabase URL and anon key to <code>.env.local</code>, run the migration, and create the manual admin user before opening protected admin routes.
          </p>
        </div>
      </div>
    );
  }

  if (pathname === "/admin/login") return <>{children}</>;
  if (!ready) return <div className="container-shell grid min-h-[680px] place-items-center text-sm" style={{ color: "var(--muted)" }}>Checking secure session…</div>;

  return (
    <div className="container-shell grid min-h-[680px] gap-6 py-8 lg:grid-cols-[220px_1fr]">
      <aside className="surface h-fit rounded-2xl p-3 lg:sticky lg:top-24">
        <p className="px-3 py-2 text-xs font-black uppercase tracking-widest text-emerald-500">Admin</p>
        {links.map(([label, href]) => (
          <Link key={href} href={href} className={`block rounded-lg px-3 py-2.5 text-sm font-bold ${pathname === href ? "bg-emerald-500/10 text-emerald-500" : "opacity-75 hover:bg-emerald-500/10 hover:opacity-100"}`}>{label}</Link>
        ))}
        <button type="button" onClick={logout} className="mt-3 w-full border-t px-3 pt-4 text-left text-sm text-red-500" style={{ borderColor: "var(--line)" }}>Sign out</button>
        <Link href="/" className="mt-3 block border-t px-3 pt-4 text-sm" style={{ borderColor: "var(--line)" }}>View website</Link>
      </aside>
      <section className="surface min-w-0 rounded-2xl p-6 sm:p-8">{children}</section>
    </div>
  );
}
