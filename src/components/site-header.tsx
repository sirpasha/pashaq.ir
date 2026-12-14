import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const nav = [
  { href: "#projects", label: "پروژه‌ها" },
  { href: "#posts", label: "نوشته‌ها" },
  { href: "#contact", label: "تماس" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-surface/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-white">
            پ
          </span>
          <span className="text-sm font-semibold tracking-tight">پاشا قمی</span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="ناوبری اصلی">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
