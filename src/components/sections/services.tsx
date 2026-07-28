import { icons } from "@/components/icons/registry";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-border/60 bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {services.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {services.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service) => {
            const Icon = icons[service.icon];
            return (
              <div
                key={service.title}
                className="rounded-xl border border-border bg-background p-6 transition hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-12px_rgba(0,0,0,0.12)]"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  {Icon ? <Icon className="size-5" /> : null}
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
