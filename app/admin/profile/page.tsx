"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ProfileForm = {
  id: number;
  name: string;
  title: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  photo_url: string;
  cv_pdf_url: string;
};

const defaults: ProfileForm = {
  id: 1,
  name: "",
  title: "",
  tagline: "",
  summary: "",
  email: "",
  phone: "",
  linkedin: "",
  photo_url: "",
  cv_pdf_url: "",
};

export default function ProfileAdmin() {
  const [form, setForm] = useState<ProfileForm>(defaults);
  const [message, setMessage] = useState("");
  useEffect(() => {
    void createClient().from("profiles").select("*").eq("id", 1).single().then(({ data, error }) => {
      if (error) setMessage(error.message);
      else if (data) setForm({ ...defaults, ...data });
    });
  }, []);
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const { error } = await createClient().from("profiles").upsert(form);
    setMessage(error ? error.message : "Profile saved successfully.");
  }
  function update<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }
  return (
    <div><p className="section-kicker">Profile</p><h1 className="heading mt-3 text-4xl font-semibold">Public profile</h1><form onSubmit={save} className="mt-8 grid gap-5">
      {([["name","Name"],["title","Title"],["tagline","Tagline"],["email","Email"],["phone","Phone"],["linkedin","LinkedIn"],["photo_url","Photo URL"],["cv_pdf_url","CV PDF URL"]] as const).map(([key,label]) => (
        <label key={key} className="grid gap-2 text-sm font-bold">{label}<input value={form[key]} onChange={(event) => update(key, event.target.value)} className="h-12 rounded-lg border px-4" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label>
      ))}
      <label className="grid gap-2 text-sm font-bold">Summary<textarea value={form.summary} onChange={(event) => update("summary", event.target.value)} rows={5} className="rounded-lg border px-4 py-3" style={{ borderColor: "var(--line)", background: "var(--background)" }} /></label>
      {message && <p className="text-sm" style={{ color: "var(--muted)" }}>{message}</p>}
      <button type="submit" className="h-12 w-fit rounded-full bg-emerald-500 px-6 text-sm font-extrabold text-slate-950">Save changes</button>
    </form></div>
  );
}
