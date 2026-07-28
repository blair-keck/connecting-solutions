import { icons } from "@/components/icons/registry";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-border/60">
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
                className="rounded-xl border border-border p-6 transition-colors hover:border-foreground/20"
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
