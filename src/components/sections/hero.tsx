import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 15% 0%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 15% 0%, black, transparent 75%)",
          opacity: 0.5,
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            <span className="text-sm font-medium tracking-tight text-muted-foreground">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {hero.headline.map((line, i) => (
              <span key={line} className={i === 0 ? "block" : "block text-muted-foreground"}>
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {hero.subhead}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "group text-muted-foreground hover:text-foreground",
              )}
            >
              {hero.secondaryCta.label}
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
