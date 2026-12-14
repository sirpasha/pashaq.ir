import type { Profile } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-raised/40 px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 -top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"
            />

            <h2 className="relative text-2xl font-bold tracking-tight sm:text-4xl">
              چیزی برای ساختن داری؟
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
              اگر روی محصولی با هوش مصنوعی کار می‌کنی و دنبال کسی هستی که از لایهٔ مدل تا رابط
              کاربری را بفهمد، بنویس.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
              <span aria-hidden>←</span>
            </a>

            <p className="relative mt-4 text-xs text-muted">{profile.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
