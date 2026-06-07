export default function Header() {
  return (
    <header className="relative border-b-cartoon border-border bg-surface/95 shadow-cartoon shadow-border backdrop-blur-sm">
      <div className="h-1.5 w-full bg-linear-to-r from-accent to-classic-mustard" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="animate-fade-up">
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-classic-navy sm:text-base">
            Hackathon 2026
          </p>
          <h1 className="mt-1.5 font-display text-4xl font-bold text-ink sm:text-5xl lg:text-display-xl">
            Sponsor Dashboard
          </h1>
        </div>

        <div className="hidden animate-fade-up items-center gap-2.5 rounded-pill border-cartoon border-border bg-classic-mustard px-5 py-2.5 shadow-cartoon shadow-border sm:flex [animation-delay:120ms]">
          <span
            className="h-3 w-3 animate-pulse-soft rounded-full border-2 border-border bg-success"
            aria-hidden
          />
          <span className="font-display text-base font-bold text-ink">
            Live
          </span>
        </div>
      </div>
    </header>
  );
}
