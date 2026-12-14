import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";

export function Stats() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border/60 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 70} className="bg-surface">
            <div className="px-5 py-8 text-center">
              <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1.5 text-xs text-muted sm:text-sm">
                {stat.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
