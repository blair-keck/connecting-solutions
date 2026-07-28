import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cta } from "@/lib/content";

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted/30 px-8 py-16 text-center sm:px-12 md:py-20">
          <span
            className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-brand/40 to-transparent"
            aria-hidden="true"
          />
          <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {cta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {cta.subheading}
          </p>
          <div className="mt-8">
            <a
              href={cta.primary.href}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              {cta.primary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
