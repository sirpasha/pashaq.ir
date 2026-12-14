"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field, SaveButton, TextInput, Toggle } from "./field";

export type ListRow = {
  id?: string;
  sort_order?: number;
  published?: boolean;
} & Record<string, unknown>;

export function ListEditor({
  table,
  initial,
  columns,
}: {
  table: string;
  initial: ListRow[];
  columns: { key: string; label: string; kind?: "number" }[];
}) {
  const router = useRouter();
  const [rows, setRows] = useState<ListRow[]>(initial);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function reload() {
    const res = await fetch(`/api/admin/${table}`, { cache: "no-store" });
    const json = (await res.json().catch(() => ({}))) as { data?: ListRow[] };
    if (res.ok && json.data) setRows(json.data);
  }

  function patch(index: number, key: string, value: unknown) {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  }

  async function save(row: ListRow) {
    setBusy(true);
    setNote("");
    const body: Record<string, unknown> = { published: row.published !== false };
    for (const column of columns) body[column.key] = row[column.key];

    const res = await fetch(row.id ? `/api/admin/${table}/${row.id}` : `/api/admin/${table}`, {
      method: row.id ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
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
    await fetch(`/api/admin/${table}/${id}`, { method: "DELETE" });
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
          className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-surface-raised/30 p-4"
        >
          {columns.map((column) => (
            <div key={column.key} className="min-w-32 flex-1">
              <Field label={column.label}>
                <TextInput
                  type={column.kind === "number" ? "number" : "text"}
                  value={String(row[column.key] ?? "")}
                  onChange={(e) =>
                    patch(
                      index,
                      column.key,
                      column.kind === "number" ? Number(e.target.value) : e.target.value,
                    )
                  }
                />
              </Field>
            </div>
          ))}

          <Toggle
            checked={row.published !== false}
            onChange={(v) => patch(index, "published", v)}
            label="فعال"
          />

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
        </form>
      ))}

      <button
        type="button"
        onClick={() =>
          setRows((prev) => [
            ...prev,
            { published: true, sort_order: prev.length, ...Object.fromEntries(columns.map((c) => [c.key, c.kind === "number" ? 0 : ""])) },
          ])
        }
        className="rounded-xl border border-dashed border-border px-4 py-2 text-sm text-muted"
      >
        افزودن ردیف
      </button>

      {note ? <p className="text-xs text-muted">{note}</p> : null}
    </div>
  );
}
