export type Profile = {
  name: string;
  handle: string;
  bio: string;
  email: string;
  location: string;
};

export type HeroCopy = {
  badge: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type Stat = {
  id?: string;
  value: number;
  suffix: string;
  label: string;
  sort_order?: number;
  published?: boolean;
};

export type Project = {
  id?: string;
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  href: string;
  featured: boolean;
  source?: string;
  repo?: string | null;
  sort_order?: number;
  published?: boolean;
};

export type Post = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  date: string;
  read: string;
  href: string;
  sort_order?: number;
  published?: boolean;
};

export type Social = {
  id?: string;
  label: string;
  href: string;
  icon: string;
  sort_order?: number;
  published?: boolean;
};

export type SiteData = {
  profile: Profile;
  hero: HeroCopy;
  roles: string[];
  stack: string[];
  stats: Stat[];
  projects: Project[];
  posts: Post[];
  socials: Social[];
};
