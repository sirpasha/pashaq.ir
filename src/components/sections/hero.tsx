import type { HeroCopy, Profile, Social } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";
import { Typewriter } from "@/components/ui/typewriter";
import { SocialIcon } from "@/components/ui/social-icon";

export function Hero({
  profile,
  hero,
  roles,
  socials,
}: {
  profile: Profile;
  hero: HeroCopy;
  roles: string[];
  socials: Social[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-52 start-[15%] h-[34rem] w-[34rem] rounded-full bg-accent/25 blur-[130px] animate-aurora"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 end-[10%] h-[26rem] w-[26rem] rounded-full bg-accent-2/25 blur-[130px] animate-aurora [animation-delay:-7s]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised/60 px-3 py-1 text-xs text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {hero.badge}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-4xl font-bold leading-[1.25] tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 flex min-h-[2.5rem] flex-wrap items-center gap-x-2 text-xl font-medium text-muted sm:text-2xl">
            <span>می‌سازم:</span>
            <Typewriter words={roles} className="text-gradient font-semibold" />
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">{profile.bio}</p>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {hero.ctaPrimary}
              <span aria-hidden>←</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-raised"
            >
              {hero.ctaSecondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex items-center gap-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
