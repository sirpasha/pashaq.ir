"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/lib/types";
import { Field, SaveButton, TextArea, TextInput, Toggle } from "./field";

type Draft = Omit<Project, "tags"> & { tags: string; id?: string };

function toDraft(project: Project): Draft {
  return { ...project, tags: (project.tags ?? []).join("، ") };
}

const BLANK: Draft = {
  title: "",
  kicker: "",
  description: "",
  tags: "",
  href: "#",
  featured: false,
  published: true,
};

export function ProjectsEditor({ initial }: { initial: Project[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Draft[]>(initial.map(toDraft));
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function reload() {
    const res = await fetch("/api/admin/projects", { cache: "no-store" });
    const json = (await res.json().catch(() => ({}))) as { data?: Project[] };
    if (res.ok && json.data) setRows(json.data.map(toDraft));
  }

  function patch(index: number, key: keyof Draft, value: unknown) {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  }

  async function save(row: Draft) {
    setBusy(true);
    setNote("");
    const payload = {
      ...row,
      tags: row.tags
        .split(/[،,]/)
        .map((t) => t.trim())
        .filter(Boolean),
    };
    const res = await fetch(row.id ? `/api/admin/projects/${row.id}` : "/api/admin/projects", {
      method: row.id ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusy(false);
    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      setNote(json.error ?? "ذخیره نشد");
      return;
    }
    setNote("ذخیره شد");
    await reload();
    router.refresh();
  }

  async function remove(id: string) {
    setBusy(true);
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    setBusy(false);
    await reload();
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <form
          key={row.id ?? `new-${index}`}
          onSubmit={(e) => {
            e.preventDefault();
            void save(row);
          }}
          className="space-y-3 rounded-xl border border-border bg-surface-raised/30 p-4"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="عنوان">
              <TextInput value={row.title} onChange={(e) => patch(index, "title", e.target.value)} />
            </Field>
            <Field label="برچسب بالای کارت">
              <TextInput value={row.kicker} onChange={(e) => patch(index, "kicker", e.target.value)} />
            </Field>
            <Field label="لینک">
              <TextInput value={row.href} onChange={(e) => patch(index, "href", e.target.value)} dir="ltr" />
            </Field>
          </div>

          <Field label="توضیح">
            <TextArea
              value={row.description}
              onChange={(e) => patch(index, "description", e.target.value)}
              className="min-h-16"
            />
          </Field>

          <Field label="تکنولوژی‌ها" hint="با ویرگول جدا کن">
            <TextInput value={row.tags} onChange={(e) => patch(index, "tags", e.target.value)} />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <Toggle
                checked={row.featured === true}
                onChange={(v) => patch(index, "featured", v)}
                label="شاخص"
              />
              <Toggle
                checked={row.published !== false}
                onChange={(v) => patch(index, "published", v)}
                label="منتشرشده"
              />
            </div>
            <div className="flex items-center gap-2">
              {row.id ? (
                <button
                  type="button"
                  onClick={() => void remove(row.id as string)}
                  className="rounded-lg border border-border px-3 py-2 text-xs text-muted"
                >
                  حذف
                </button>
              ) : null}
              <SaveButton busy={busy} />
            </div>
          </div>
        </form>
      ))}

      <button
        type="button"
        onClick={() => setRows((prev) => [...prev, { ...BLANK }])}
        className="rounded-xl border border-dashed border-border px-4 py-2 text-sm text-muted"
      >
        افزودن پروژه
      </button>

      {note ? <p className="text-xs text-muted">{note}</p> : null}
    </div>
  );
}
