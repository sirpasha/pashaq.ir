"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { HeroCopy, Profile } from "@/lib/types";
import { Field, SaveButton, TextArea, TextInput } from "./field";

export function SettingsEditor({
  profile,
  hero,
  stack,
}: {
  profile: Profile;
  hero: HeroCopy;
  stack: string[];
}) {
  const router = useRouter();
  const [p, setP] = useState<Profile>(profile);
  const [h, setH] = useState<HeroCopy>(hero);
  const [s, setS] = useState(stack.join("، "));
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function save() {
    setBusy(true);
    setNote("");

    const entries: [string, unknown][] = [
      ["profile", p],
      ["hero", h],
      [
        "stack",
        s
          .split(/[،,]/)
          .map((item) => item.trim())
          .filter(Boolean),
      ],
    ];

    for (const [key, value] of entries) {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        setBusy(false);
        setNote(json.error ?? "ذخیره نشد");
        return;
      }
    }

    setBusy(false);
    setNote("ذخیره شد");
    router.refresh();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      className="space-y-5 rounded-2xl border border-border bg-surface-raised/30 p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="نام">
          <TextInput value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
        </Field>
        <Field label="یوزرنیم">
          <TextInput value={p.handle} onChange={(e) => setP({ ...p, handle: e.target.value })} dir="ltr" />
        </Field>
        <Field label="ایمیل">
          <TextInput value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} dir="ltr" />
        </Field>
        <Field label="موقعیت">
          <TextInput value={p.location} onChange={(e) => setP({ ...p, location: e.target.value })} />
        </Field>
      </div>

      <Field label="بیو">
        <TextArea value={p.bio} onChange={(e) => setP({ ...p, bio: e.target.value })} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="نشان بالای هیرو">
          <TextInput value={h.badge} onChange={(e) => setH({ ...h, badge: e.target.value })} />
        </Field>
        <Field label="دکمهٔ اصلی">
          <TextInput value={h.ctaPrimary} onChange={(e) => setH({ ...h, ctaPrimary: e.target.value })} />
        </Field>
        <Field label="دکمهٔ دوم">
          <TextInput value={h.ctaSecondary} onChange={(e) => setH({ ...h, ctaSecondary: e.target.value })} />
        </Field>
      </div>

      <Field label="فناوری‌ها" hint="با ویرگول جدا کن">
        <TextArea value={s} onChange={(e) => setS(e.target.value)} className="min-h-16" />
      </Field>

      <div className="flex items-center gap-3">
        <SaveButton busy={busy} />
        {note ? <span className="text-xs text-muted">{note}</span> : null}
      </div>
    </form>
  );
}
