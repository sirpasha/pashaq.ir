"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteData } from "@/lib/types";
import { PostsEditor } from "./posts-editor";
import { SocialsEditor } from "./socials-editor";
import { ProjectsEditor } from "./projects-editor";
import { ListEditor, type ListRow } from "./list-editor";
import { SettingsEditor } from "./settings-editor";

const TABS = [
  { id: "posts", label: "نوشته‌ها" },
  { id: "socials", label: "شبکه‌های اجتماعی" },
  { id: "projects", label: "پروژه‌ها" },
  { id: "stats", label: "آمار" },
  { id: "roles", label: "نقش‌ها" },
  { id: "settings", label: "تنظیمات" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function Dashboard({ data }: { data: SiteData }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("posts");

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const statRows = data.stats as unknown as ListRow[];
  const roleRows = data.roles.map((text, index) => ({
    text,
    sort_order: index,
    published: true,
  })) as unknown as ListRow[];

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">پنل مدیریت</h1>
          <p className="mt-1 text-xs text-muted">محتوای سایت از سوپابیس خوانده می‌شود.</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/"
            className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:bg-surface-raised"
          >
            دیدن سایت
          </a>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:bg-surface-raised"
          >
            خروج
          </button>
        </div>
      </header>

      <nav aria-label="بخش‌های پنل" className="mt-6 flex flex-wrap gap-1 border-b border-border/60 pb-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-current={tab === item.id ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
              tab === item.id
                ? "bg-surface-raised font-medium text-foreground"
                : "text-muted hover:bg-surface-raised/60"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {tab === "posts" ? <PostsEditor initial={data.posts} /> : null}
        {tab === "socials" ? <SocialsEditor initial={data.socials} /> : null}
        {tab === "projects" ? <ProjectsEditor initial={data.projects} /> : null}
        {tab === "stats" ? (
          <ListEditor
            table="stats"
            initial={statRows}
            columns={[
              { key: "value", label: "عدد", kind: "number" },
              { key: "suffix", label: "پسوند" },
              { key: "label", label: "برچسب" },
            ]}
          />
        ) : null}
        {tab === "roles" ? (
          <ListEditor table="roles" initial={roleRows} columns={[{ key: "text", label: "متن" }]} />
        ) : null}
        {tab === "settings" ? (
          <SettingsEditor profile={data.profile} hero={data.hero} stack={data.stack} />
        ) : null}
      </div>
    </div>
  );
}
