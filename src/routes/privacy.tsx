import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Hemba" },
      {
        name: "description",
        content: "How Hemba handles the details you send through this website.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.hembas.site/privacy" }],
  }),
  component: Privacy,
});

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "What we collect",
    body: [
      "This website has one contact form. It does not submit anything to a server: when you send it, your own mail app opens with a pre-filled email to hello@hemba.io containing the name, work email, company, and project details you typed. We only receive what you choose to send in that email.",
      "If you email or call us directly, we receive the contact details and message you share.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details only to reply to your inquiry, prepare a proposal, and — if we work together — deliver the project. We do not sell your details, and we do not add you to a marketing list.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "Your email is handled by our email provider so we can read and reply to it. We share your details with no one else, except where the law requires it or where you ask us to (for example, introducing you to a collaborator).",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Inquiry emails are kept while they are relevant to a possible or ongoing project. You can ask us to delete your details at any time and we will do so, unless we must keep a record for legal or accounting reasons.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask what details we hold about you, ask us to correct them, or ask us to delete them. Write to hello@hemba.io and we will respond.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If how we handle details changes, we will update this page and the date below.",
    ],
  },
];

function Privacy() {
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
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-16 sm:py-20">
        <p className="text-sm text-muted">hemba. · Thoubal, Manipur, India</p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight text-fg sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated 26 December 2026</p>
        <div className="mt-10 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-medium tracking-tight text-fg">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">Contact</h2>
            <p className="mt-3 text-base text-muted">
              Questions about privacy:{" "}
              <a href="mailto:hello@hemba.io" className="text-fg underline decoration-accent underline-offset-4 hover:text-accent">
                hello@hemba.io
              </a>{" "}
              or +91 60094 19961. Sabantongba Awang Leikai, Thoubal, Manipur, India.
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 hemba.</p>
          <a href="/" className="transition-colors duration-200 hover:text-fg">
            Back to home
          </a>
        </div>
      </footer>
    </div>
  );
}
