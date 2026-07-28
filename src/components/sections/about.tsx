import { Check } from "lucide-react";

import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-border/60 bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-5 md:gap-16">
          <div className="md:col-span-2">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {about.heading}
            </h2>
            <ul className="mt-8 space-y-3">
              {about.highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Check className="size-3" />
                  </span>
                  <span className="text-sm text-foreground">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 md:col-span-3">
            {about.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
