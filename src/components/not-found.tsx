import { ArrowUpRight } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <header className="border-b border-line bg-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="/" className="font-serif text-2xl leading-none text-fg">
            hemba<span className="text-accent">.</span>
          </a>
          <nav className="flex items-center gap-6" aria-label="Primary">
            <a href="/#services" className="hidden min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-fg sm:inline-flex">
              Services
            </a>
            <a href="https://portfolio.hembas.site" className="hidden min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-fg sm:inline-flex">
              Portfolio
            </a>
            <a href="/#contact" className="inline-flex min-h-11 items-center bg-accent px-4 text-sm font-medium text-ink">
              Start a project
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-20">
        <p className="text-sm text-accent">404</p>
        <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight text-balance text-fg sm:text-5xl">
          This page doesn’t exist.
        </h1>
        <p className="mt-5 max-w-lg text-base text-muted sm:text-lg">
          The link may be old or mistyped. Head back home, or tell us what you need built.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            Back to home
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a
            href="/#services"
            className="inline-flex min-h-11 items-center border border-line px-5 text-sm text-fg transition-colors duration-200 hover:border-fg"
          >
            View services
          </a>
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 hemba.</p>
          <a href="/privacy" className="transition-colors duration-200 hover:text-fg">
            Privacy
          </a>
        </div>
      </footer>
    </div>
  );
}
