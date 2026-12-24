"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type MediaFile = { name: string; id: string | null };

export default function MediaAdmin() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [message, setMessage] = useState("");

  async function load() {
    const supabase = createClient();
    const { data, error } = await supabase.storage.from("portfolio-media").list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } });
    if (error) setMessage(error.message);
    else setFiles((data ?? []).map((item) => ({ name: item.name, id: item.id })));
  }

  useEffect(() => {
    let active = true;
    const supabase = createClient();
    supabase.storage.from("portfolio-media").list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } }).then(({ data, error }) => {
      if (!active) return;
      if (error) setMessage(error.message);
      else setFiles((data ?? []).map((item) => ({ name: item.name, id: item.id })));
    });
    return () => { active = false; };
  }, []);

  async function setProfileImage(name: string) {
    setMessage("");
    try {
      const supabase = createClient();
      const { data } = supabase.storage.from("portfolio-media").getPublicUrl(name);
      const { error } = await supabase.from("profiles").update({ photo_url: data.publicUrl }).eq("id", 1).select("id").single();
      if (error) throw error;
      setMessage("Profile photo updated. Refresh the public homepage to see it.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The profile photo could not be saved.");
    }
  }

  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage("");
    try {
      const supabase = createClient();
      const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const { error } = await supabase.storage.from("portfolio-media").upload(path, file, { upsert: false });
      if (error) throw error;
      await setProfileImage(path);
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to upload.");
    }
  }

  async function remove(name: string) {
    if (!window.confirm("Delete this media file?")) return;
    const supabase = createClient();
    const { error } = await supabase.storage.from("portfolio-media").remove([name]);
    if (error) setMessage(error.message);
    else {
      await load();
      setMessage("Media deleted.");
    }
  }

  return (
    <div>
      <p className="section-kicker">Media</p><h1 className="heading mt-3 text-4xl font-semibold">Portfolio media</h1>
      <label className="mt-8 block cursor-pointer rounded-xl border border-dashed p-10 text-center" style={{ borderColor: "var(--line)" }}>
        <input type="file" accept="image/*" onChange={upload} className="hidden" />
        <p className="font-bold">Upload profile photo</p>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>Choose an image to upload to Supabase Storage.</p>
      </label>
      {message && <p className="mt-5 text-sm" style={{ color: "var(--muted)" }}>{message}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {files.map((file) => {
          const supabase = createClient();
          const url = supabase.storage.from("portfolio-media").getPublicUrl(file.name).data.publicUrl;
          return (
            <article key={file.name} className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--line)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={file.name} className="h-40 w-full object-cover" />
              <div className="flex items-center justify-between gap-3 p-3"><p className="truncate text-xs">{file.name}</p><div className="flex shrink-0 gap-3"><button type="button" onClick={() => setProfileImage(file.name)} className="text-xs font-bold text-emerald-500">Set as profile photo</button><button type="button" onClick={() => remove(file.name)} className="text-xs font-bold text-red-500">Delete</button></div></div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
