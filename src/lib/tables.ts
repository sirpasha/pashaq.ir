export const TABLES = ["posts", "projects", "socials", "stats", "roles"] as const;

export type Table = (typeof TABLES)[number];

export const FIELDS: Record<Table, string[]> = {
  posts: ["title", "slug", "excerpt", "body", "date", "read", "href", "sort_order", "published"],
  projects: [
    "title",
    "kicker",
    "description",
    "tags",
    "href",
    "featured",
    "source",
    "repo",
    "sort_order",
    "published",
  ],
  socials: ["label", "href", "icon", "sort_order", "published"],
  stats: ["value", "suffix", "label", "sort_order", "published"],
  roles: ["text", "sort_order", "published"],
};

export function isTable(value: string): value is Table {
  return (TABLES as readonly string[]).includes(value);
}

export function sanitize(table: Table, body: unknown): Record<string, unknown> {
  const source = (body ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const field of FIELDS[table]) {
    if (field in source) out[field] = source[field];
  }
  return out;
}

export function slugify(input: string): string {
  const s = input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .slice(0, 80);
  return s || `post-${Date.now()}`;
}
