import { technologies } from "@/lib/content";

export function Technologies() {
  return (
    <section id="technology" className="scroll-mt-16 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {technologies.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {technologies.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.items.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-border p-5 transition-colors hover:border-foreground/20"
            >
              <div className="font-heading text-base font-semibold tracking-tight">
                {tech.name}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {tech.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
