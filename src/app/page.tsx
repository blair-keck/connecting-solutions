export default function Home() {
  return (
    <main id="main" className="flex-1">
      {/*
        Section composition lands in Phase 2:
        Hero, Featured Work, Services, Technology, About, CTA.
        The navbar and footer chrome are wired up in the root layout.
      */}
      <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center px-6 py-24">
        <p className="font-heading text-sm text-muted-foreground">
          Shell in place — sections coming next.
        </p>
      </div>
    </main>
  );
}
