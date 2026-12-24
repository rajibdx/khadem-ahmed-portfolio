"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const supabase = createClient();
      const data = new FormData(event.currentTarget);
      const { error } = await supabase.auth.signInWithPassword({ email: String(data.get("email")), password: String(data.get("password")) });
      if (error) setError(error.message);
      else router.push("/admin");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in.");
    }
  }
  return (
    <div className="container-shell grid min-h-[620px] place-items-center py-12"><form onSubmit={submit} className="surface w-full max-w-md rounded-2xl p-7"><p className="section-kicker">Secure access</p><h1 className="heading mt-3 text-3xl font-semibold">Admin login</h1><label className="mt-7 grid gap-2 text-sm font-bold">Email<input name="email" type="email" required className="h-12 rounded-lg border px-4" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label><label className="mt-4 grid gap-2 text-sm font-bold">Password<input name="password" type="password" required className="h-12 rounded-lg border px-4" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label>{error && <p className="mt-4 text-sm text-red-500">{error}</p>}<button type="submit" className="mt-6 h-12 w-full rounded-full bg-emerald-500 text-sm font-extrabold text-slate-950">Sign in</button></form></div>
  );
}
