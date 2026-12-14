import { stack } from "@/lib/content";

export function StackMarquee() {
  const items = [...stack, ...stack];

  return (
    <section aria-label="فناوری‌ها" className="border-b border-border/60 py-6">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="whitespace-nowrap rounded-full border border-border bg-surface-raised/50 px-4 py-1.5 text-sm text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
