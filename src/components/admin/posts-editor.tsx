"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Post } from "@/lib/types";
import { renderMarkdown } from "@/lib/markdown";
import { Field, SaveButton, TextArea, TextInput, Toggle } from "./field";

type Draft = Partial<Post> & { id?: string };

const BLANK: Draft = {
  title: "",
  slug: "",
  excerpt: "",
  body: "",
  date: "",
  read: "",
  href: "",
  published: true,
};

export function PostsEditor({ initial }: { initial: Post[] }) {
  const router = useRouter();
  const [items, setItems] = useState<Post[]>(initial);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  async function reload() {
    const res = await fetch("/api/admin/posts", { cache: "no-store" });
    const json = (await res.json().catch(() => ({}))) as { data?: Post[] };
    if (res.ok && json.data) setItems(json.data);
  }

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function save() {
    if (!draft) return;
    setBusy(true);
    setNote("");

    const isNew = !draft.id;
    const res = await fetch(isNew ? "/api/admin/posts" : `/api/admin/posts/${draft.id}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    });
    const json = (await res.json().catch(() => ({}))) as { error?: string };

    setBusy(false);

    if (!res.ok) {
      setNote(json.error ?? "ذخیره نشد");
      return;
    }

    setNote("ذخیره شد");
    setDraft(null);
    await reload();
    router.refresh();
  }

  async function remove(id: string) {
    setBusy(true);
    await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    setBusy(false);
    setConfirmId(null);
    await reload();
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <aside>
        <button
          type="button"
          onClick={() => {
            setDraft({ ...BLANK });
            setPreview(false);
            setNote("");
          }}
          className="w-full rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          نوشتهٔ جدید
        </button>

        <ul className="mt-4 space-y-1">
          {items.map((post) => (
            <li key={post.id ?? post.slug}>
              <button
                type="button"
                onClick={() => {
                  setDraft({ ...post });
                  setPreview(false);
                  setNote("");
                }}
                className={`w-full rounded-lg px-3 py-2 text-start text-sm transition-colors ${
                  draft?.id === post.id
                    ? "bg-surface-raised font-medium"
                    : "text-muted hover:bg-surface-raised/60"
                }`}
              >
                <span className="line-clamp-1">{post.title}</span>
                <span className="mt-0.5 block text-[11px] text-muted/70">
                  {post.published === false ? "پیش‌نویس" : post.date || "بدون تاریخ"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section>
        {!draft ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted">
            یک نوشته انتخاب کن یا نوشتهٔ جدید بساز.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void save();
            }}
            className="space-y-4 rounded-2xl border border-border bg-surface-raised/30 p-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="عنوان">
                <TextInput
                  value={draft.title ?? ""}
                  onChange={(e) => set("title", e.target.value)}
                  required
                />
              </Field>
              <Field label="نامک (slug)" hint="خالی بگذار تا از عنوان ساخته شود">
                <TextInput
                  value={draft.slug ?? ""}
                  onChange={(e) => set("slug", e.target.value)}
                  dir="ltr"
                />
              </Field>
              <Field label="تاریخ">
                <TextInput
                  value={draft.date ?? ""}
                  onChange={(e) => set("date", e.target.value)}
                  placeholder="۱۴۰۵/۰۹/۲۳"
                />
              </Field>
              <Field label="زمان مطالعه">
                <TextInput
                  value={draft.read ?? ""}
                  onChange={(e) => set("read", e.target.value)}
                  placeholder="۷ دقیقه"
                />
              </Field>
            </div>

            <Field label="خلاصه">
              <TextArea
                value={draft.excerpt ?? ""}
                onChange={(e) => set("excerpt", e.target.value)}
                className="min-h-16"
              />
            </Field>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-muted">متن (مارک‌داون)</span>
                <button
                  type="button"
                  onClick={() => setPreview((v) => !v)}
                  className="rounded-md border border-border px-2 py-1 text-[11px] text-muted"
                >
                  {preview ? "ویرایش" : "پیش‌نمایش"}
                </button>
              </div>

              {preview ? (
                <div
                  className="min-h-64 rounded-lg border border-border bg-surface p-4 text-sm leading-8 [&_a]:text-accent [&_a]:underline [&_blockquote]:border-s-2 [&_blockquote]:border-accent/40 [&_blockquote]:ps-4 [&_code]:rounded [&_code]:bg-surface-raised [&_code]:px-1.5 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:font-semibold [&_li]:my-1 [&_p]:my-3 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-surface-raised [&_pre]:p-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:ps-6"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(draft.body ?? "") }}
                />
              ) : (
                <TextArea
                  value={draft.body ?? ""}
                  onChange={(e) => set("body", e.target.value)}
                  className="min-h-64 font-mono text-[13px] leading-7"
                  dir="auto"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
              <Toggle
                checked={draft.published !== false}
                onChange={(v) => set("published", v)}
                label="منتشرشده"
              />

              <div className="flex items-center gap-2">
                {draft.id ? (
                  confirmId === draft.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void remove(draft.id as string)}
                        className="rounded-lg bg-danger px-3 py-2 text-xs text-danger-foreground"
                      >
                        مطمئنم، حذف کن
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="rounded-lg border border-border px-3 py-2 text-xs text-muted"
                      >
                        انصراف
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(draft.id as string)}
                      className="rounded-lg border border-border px-3 py-2 text-xs text-muted"
                    >
                      حذف
                    </button>
                  )
                ) : null}
                <SaveButton busy={busy} />
              </div>
            </div>

            {note ? <p className="text-xs text-muted">{note}</p> : null}
          </form>
        )}
      </section>
    </div>
  );
}
