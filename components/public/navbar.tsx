"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Expertise", "/expertise"],
  ["Achievements", "/achievements"],
  ["Credentials", "/credentials"],
  ["Contact", "/contact"],
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <nav className="no-print sticky top-0 z-50 border-b" style={{ borderColor: "var(--line)", background: "color-mix(in srgb, var(--background) 88%, transparent)", backdropFilter: "blur(16px)" }}>
      <div className="container-shell flex h-18 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Go to home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-sm font-black text-slate-950">KA</span>
          <span className="hidden text-sm font-bold sm:block">Khadem Ahmed</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-semibold opacity-75 transition hover:opacity-100 hover:text-emerald-500">{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="grid h-10 w-10 place-items-center rounded-full border" style={{ borderColor: "var(--line)" }}>
            {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border lg:hidden" style={{ borderColor: "var(--line)" }}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="container-shell grid gap-2 border-t py-4 lg:hidden" style={{ borderColor: "var(--line)" }}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-emerald-500/10">{label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
