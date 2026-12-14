import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPostBySlug } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";

export const revalidate = 60;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getPostBySlug(slug);
  if (!post) return { title: "نوشته پیدا نشد" };

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      url: `https://pashaq.ir/posts/${post.slug}`,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const { post, socials } = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 py-16">
        <Link href="/#posts" className="text-xs text-muted hover:text-accent">
          ← برگشت به نوشته‌ها
        </Link>

        <h1 className="mt-4 text-3xl font-bold leading-snug tracking-tight">{post.title}</h1>

        <div className="mt-3 flex items-center gap-3 text-xs text-muted">
          {post.date ? <span>{post.date}</span> : null}
          {post.read ? (
            <>
              <span aria-hidden>·</span>
              <span>{post.read}</span>
            </>
          ) : null}
        </div>

        {post.excerpt ? (
          <p className="mt-6 border-s-2 border-accent/40 ps-4 text-sm leading-7 text-muted">
            {post.excerpt}
          </p>
        ) : null}

        <article
          className="mt-8 text-[15px] leading-8 text-muted [&_a]:text-accent [&_a]:underline [&_blockquote]:my-4 [&_blockquote]:border-s-2 [&_blockquote]:border-accent/40 [&_blockquote]:ps-4 [&_code]:rounded [&_code]:bg-surface-raised [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px] [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:my-1 [&_p]:my-4 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface-raised [&_pre]:p-4 [&_strong]:text-foreground [&_ul]:my-4 [&_ul]:list-disc [&_ul]:ps-6"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
      </main>
      <SiteFooter socials={socials} />
    </>
  );
}
