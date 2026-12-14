import type { Post } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";

export function Posts({ posts }: { posts: Post[] }) {
  return (
    <section id="posts" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-widest text-accent">نوشته‌ها</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">آخرین یادداشت‌ها</h2>
        </Reveal>

        <div className="mt-8 divide-y divide-border/60 border-y border-border/60">
          {posts.map((post, i) => (
            <Reveal key={post.id ?? post.slug} delay={i * 60}>
              <a
                href={post.href && post.href !== "#" ? post.href : `/posts/${post.slug}`}
                className="group flex flex-col gap-1 py-5 transition-colors hover:text-accent sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-medium">{post.title}</span>
                <span className="flex items-center gap-3 text-xs text-muted">
                  <span>{post.date}</span>
                  <span aria-hidden>·</span>
                  <span>{post.read}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
