import { featuredWork } from "@/lib/content";

export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-16 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {featuredWork.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {featuredWork.subheading}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featuredWork.projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-xl border border-border bg-background p-8 transition hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-12px_rgba(0,0,0,0.12)]"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-heading text-lg font-semibold tracking-tight">
                  {project.name}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {project.role}
                </span>
              </div>

              <p className="mt-5 text-xl font-medium leading-snug text-foreground">
                {project.outcome}
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
