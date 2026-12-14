"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Social } from "@/lib/types";
import { Field, SaveButton, TextInput, Toggle } from "./field";

const ICONS = ["github", "x", "telegram", "mail", "link", "linkedin", "instagram"];

export function SocialsEditor({ initial }: { initial: Social[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Social[]>(initial);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function reload() {
    const res = await fetch("/api/admin/socials", { cache: "no-store" });
    const json = (await res.json().catch(() => ({}))) as { data?: Social[] };
    if (res.ok && json.data) setRows(json.data);
  }

  function patch(index: number, key: keyof Social, value: unknown) {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  }

  async function save(row: Social) {
    setBusy(true);
    setNote("");
    const res = await fetch(row.id ? `/api/admin/socials/${row.id}` : "/api/admin/socials", {
      method: row.id ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(row),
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
    await fetch(`/api/admin/socials/${id}`, { method: "DELETE" });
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
          className="grid gap-3 rounded-xl border border-border bg-surface-raised/30 p-4 sm:grid-cols-[1fr_1.4fr_10rem_auto]"
        >
          <Field label="برچسب">
            <TextInput value={row.label} onChange={(e) => patch(index, "label", e.target.value)} />
          </Field>
          <Field label="لینک">
            <TextInput
              value={row.href}
              onChange={(e) => patch(index, "href", e.target.value)}
              dir="ltr"
            />
          </Field>
          <Field label="آیکون">
            <select
              value={row.icon}
              onChange={(e) => patch(index, "icon", e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            >
              {ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </Field>
          <div className="flex items-end gap-2">
            <SaveButton busy={busy} />
            {row.id ? (
              <button
                type="button"
                onClick={() => void remove(row.id as string)}
                className="rounded-lg border border-border px-3 py-2 text-xs text-muted"
              >
                حذف
              </button>
            ) : null}
          </div>
          <div className="sm:col-span-4">
            <Toggle
              checked={row.published !== false}
              onChange={(v) => patch(index, "published", v)}
              label="نمایش در سایت"
            />
          </div>
        </form>
      ))}

      <button
        type="button"
        onClick={() =>
          setRows((prev) => [
            ...prev,
            { label: "", href: "", icon: "link", published: true, sort_order: prev.length },
          ])
        }
        className="rounded-xl border border-dashed border-border px-4 py-2 text-sm text-muted"
      >
        افزودن شبکهٔ اجتماعی
      </button>

      {note ? <p className="text-xs text-muted">{note}</p> : null}
    </div>
  );
}
