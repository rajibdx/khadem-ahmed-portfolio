"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { ConversationButton } from "@/components/public/conversation-button";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types";

export function HomeHero({ initialProfile }: { initialProfile: Profile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("profiles")
          .select("name,title,tagline,summary,email,phone,linkedin,photo_url,cv_pdf_url,id")
          .eq("id", 1)
          .maybeSingle();

        if (error) throw error;
        if (active && data) setProfile((current) => ({ ...current, ...data }));
      } catch {
        if (active) setLoadError("The live profile could not be loaded.");
      }
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  return (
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
          <p className="mt-7 max-w-2xl text-lg leading-8" style={{ color: "var(--muted)" }}>
            {profile.tagline ?? initialProfile.tagline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cv" className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400">
              <Download size={18} /> View CV
            </Link>
            <ConversationButton href="/contact">Start a conversation</ConversationButton>
          </div>
          {loadError && <p role="status" className="mt-3 text-xs text-amber-500">{loadError} Showing saved portfolio content.</p>}
        </div>
        <div className="hero-photo-card surface relative mx-auto aspect-[4/5] w-full max-w-[390px] overflow-hidden rounded-[32px] p-5">
          <div className="relative h-full overflow-hidden rounded-[24px] border" style={{ borderColor: "var(--line)", background: "linear-gradient(145deg, rgba(16,185,129,.12), transparent)" }}>
            {profile.photo_url ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photo_url} alt={profile.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-6 pb-6 pt-16 text-white">
                  <p className="heading text-2xl font-semibold">{profile.name}</p>
                  <p className="mt-2 text-sm text-white/80">{profile.title}</p>
                </div>
              </>
            ) : (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <div className="mx-auto grid h-32 w-32 place-items-center rounded-full border-8 border-emerald-500/20 bg-emerald-500 text-5xl font-black text-slate-950">
                    {profile.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("")}
                  </div>
                  <p className="heading mt-6 text-2xl font-semibold">{profile.name}</p>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>Risk · Audit · Compliance</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
