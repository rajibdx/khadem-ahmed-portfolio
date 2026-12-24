"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Value = string | number | boolean | null | string[];
type Row = Record<string, Value>;

export type CrudField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "boolean" | "array";
  required?: boolean;
  options?: string[];
};

export function AdminCrud({
  table,
  title,
  fields,
  orderBy = "sort_order",
}: {
  table: string;
  title: string;
  fields: CrudField[];
  orderBy?: string;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchRows = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase.from(table).select("*").order(orderBy);
    if (error) throw error;
    return (data ?? []) as Row[];
  }, [orderBy, table]);

  async function load() {
    setLoading(true);
    try {
      setRows(await fetchRows());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to load records.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchRows()
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((error: unknown) => {
        if (active) setMessage(error instanceof Error ? error.message : "Unable to load records.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [fetchRows]);

  function emptyRow() {
    return Object.fromEntries(fields.map((field) => [
      field.name,
      field.type === "number" ? 0 : field.type === "boolean" ? false : field.type === "array" ? [] : "",
    ]));
  }

  function updateField(name: string, value: Value) {
    setEditing((current) => ({ ...(current ?? emptyRow()), [name]: value }));
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.from(table).upsert(editing);
      if (error) throw error;
      setEditing(null);
      await load();
      setMessage("Saved successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save.");
    }
  }

  async function remove(id: Value) {
    if (!window.confirm("Delete this record?")) return;
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
      await load();
      setMessage("Deleted successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to delete.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div><p className="section-kicker">Admin</p><h1 className="heading mt-3 text-4xl font-semibold">{title}</h1></div>
        <button type="button" onClick={() => setEditing(emptyRow())} className="h-11 shrink-0 rounded-full bg-emerald-500 px-5 text-sm font-extrabold text-slate-950">Add new</button>
      </div>
      {message && <p className="mt-5 rounded-lg border px-4 py-3 text-sm" style={{ borderColor: "var(--line)" }}>{message}</p>}
      {editing && (
        <form onSubmit={save} className="mt-7 rounded-xl border p-5" style={{ borderColor: "var(--line)" }}>
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.name} className="grid gap-2 text-sm font-bold">
                {field.label}
                {field.type === "textarea" ? (
                  <textarea required={field.required} value={typeof editing[field.name] === "string" ? editing[field.name] as string : ""} onChange={(event) => updateField(field.name, event.target.value)} rows={4} className="rounded-lg border px-4 py-3" style={{ borderColor: "var(--line)", background: "var(--background)" }} />
                ) : field.type === "boolean" ? (
                  <input type="checkbox" checked={Boolean(editing[field.name])} onChange={(event) => updateField(field.name, event.target.checked)} className="h-5 w-5 accent-emerald-500" />
                ) : field.type === "array" ? (
                  <textarea value={Array.isArray(editing[field.name]) ? (editing[field.name] as string[]).join("\n") : ""} onChange={(event) => updateField(field.name, event.target.value.split("\n").filter(Boolean))} rows={5} className="rounded-lg border px-4 py-3" style={{ borderColor: "var(--line)", background: "var(--background)" }} />
                ) : (
                  <input required={field.required} type={field.type === "number" ? "number" : "text"} value={String(editing[field.name] ?? "")} onChange={(event) => updateField(field.name, field.type === "number" ? Number(event.target.value) : event.target.value)} className="h-12 rounded-lg border px-4" style={{ borderColor: "var(--line)", background: "var(--background)" }} />
                )}
              </label>
            ))}
          </div>
          <div className="mt-5 flex gap-3"><button type="submit" className="h-11 rounded-full bg-emerald-500 px-5 text-sm font-extrabold text-slate-950">Save</button><button type="button" onClick={() => setEditing(null)} className="h-11 rounded-full border px-5 text-sm font-bold" style={{ borderColor: "var(--line)" }}>Cancel</button></div>
        </form>
      )}
      <div className="mt-7 space-y-3">
        {loading ? <p className="text-sm" style={{ color: "var(--muted)" }}>Loading…</p> : rows.map((row) => (
          <article key={String(row.id)} className="rounded-xl border p-5" style={{ borderColor: "var(--line)" }}>
            <div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-xs font-black text-emerald-500">{String(row.metric ?? row.company ?? row.institution ?? row.degree ?? row.service_type ?? "")}</p><p className="mt-2 truncate font-bold">{String(row.title ?? row.role ?? row.name ?? row.body ?? row.degree ?? "")}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => setEditing({ ...row })} className="rounded-lg border px-3 py-2 text-xs font-bold" style={{ borderColor: "var(--line)" }}>Edit</button><button type="button" onClick={() => remove(row.id)} className="rounded-lg border px-3 py-2 text-xs font-bold text-red-500" style={{ borderColor: "var(--line)" }}>Delete</button></div></div>
          </article>
        ))}
        {!loading && rows.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>No records yet.</p>}
      </div>
    </div>
  );
}
