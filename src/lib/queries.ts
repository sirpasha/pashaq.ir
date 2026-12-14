import { supabaseAdmin } from "./supabase";
import type { Post, Project, SiteData, Social, Stat } from "./types";
import {
  posts as fbPosts,
  profile as fbProfile,
  projects as fbProjects,
  socials as fbSocials,
  stack as fbStack,
  stats as fbStats,
} from "./content";

const FALLBACK_HERO = {
  badge: "در دسترس برای همکاری",
  ctaPrimary: "دیدن کارها",
  ctaSecondary: "شروع گفتگو",
};

function slugify(input: string): string {
  const s = input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .slice(0, 80);
  return s || "post";
}

export const fallbackData: SiteData = {
  profile: { ...fbProfile },
  hero: FALLBACK_HERO,
  roles: [...fbProfile.roles],
  stack: [...fbStack],
  stats: fbStats.map((s) => ({ ...s })),
  projects: fbProjects.map((p) => ({ ...p, tags: [...p.tags] })),
  posts: fbPosts.map((p) => ({
    ...p,
    slug: slugify(p.title),
    excerpt: "",
    body: "",
  })),
  socials: fbSocials.map((s) => ({ ...s })),
};

function pick<T>(rows: T[] | null | undefined, fallback: T[]): T[] {
  return rows && rows.length > 0 ? rows : fallback;
}

export async function getSiteData(): Promise<SiteData> {
  const db = supabaseAdmin();
  if (!db) return fallbackData;

  try {
    const [settings, roles, stats, projects, posts, socials] = await Promise.all([
      db.from("site_settings").select("key,value"),
      db.from("roles").select("*").eq("published", true).order("sort_order"),
      db.from("stats").select("*").eq("published", true).order("sort_order"),
      db.from("projects").select("*").eq("published", true).order("sort_order"),
      db.from("posts").select("*").eq("published", true).order("sort_order"),
      db.from("socials").select("*").eq("published", true).order("sort_order"),
    ]);

    const map = new Map<string, unknown>(
      (settings.data ?? []).map((row: { key: string; value: unknown }) => [row.key, row.value]),
    );

    const profile = {
      ...fallbackData.profile,
      ...((map.get("profile") as Record<string, string> | undefined) ?? {}),
    };
    const hero = {
      ...FALLBACK_HERO,
      ...((map.get("hero") as Record<string, string> | undefined) ?? {}),
    };
    const stackSetting = map.get("stack");
    const stack = Array.isArray(stackSetting) ? (stackSetting as string[]) : fallbackData.stack;

    return {
      profile,
      hero,
      stack,
      roles: pick(
        (roles.data ?? []).map((r: { text: string }) => r.text).filter(Boolean),
        fallbackData.roles,
      ),
      stats: pick(stats.data as Stat[] | null, fallbackData.stats),
      projects: pick(projects.data as Project[] | null, fallbackData.projects),
      posts: pick(posts.data as Post[] | null, fallbackData.posts),
      socials: pick(socials.data as Social[] | null, fallbackData.socials),
    };
  } catch {
    return fallbackData;
  }
}

export async function getPostBySlug(slug: string) {
  const data = await getSiteData();
  const post = data.posts.find((p) => p.slug === slug) ?? null;
  return { post, socials: data.socials, profile: data.profile };
}
