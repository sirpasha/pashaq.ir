import type { Social } from "@/lib/types";
import { SocialIcon } from "@/components/ui/social-icon";

export function SiteFooter({ socials }: { socials: Social[] }) {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p className="text-xs text-muted">
          © ۱۴۰۵ پاشا قمی — ساخته‌شده با Next.js روی Cloudflare
        </p>
        <div className="flex items-center gap-1">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              title={s.label}
              className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
            >
              <SocialIcon name={s.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
