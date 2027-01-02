import {
  ArrowUpRight,
  Check,
  Cloud,
  Compass,
  Copy,
  Globe,
  Menu,
  PenLine,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

const NAV = [
  { href: "#services", id: "services", label: "Services" },
  { href: "#approach", id: "approach", label: "Approach" },
  { href: "#company", id: "company", label: "Company" },
  { href: "https://portfolio.hembas.site", id: "portfolio", label: "Portfolio" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

const SERVICES: { icon: LucideIcon; id: string; title: string; stack: string; detail: string }[] = [
  {
    icon: Globe,
    id: "web-development",
    title: "Website development",
    stack: "React, Next.js, Node.js",
    detail: "Business websites, product sites, dashboards, and APIs for Manipur and beyond — built to stay fast under real use.",
  },
  {
    icon: Smartphone,
    id: "mobile-apps",
    title: "Mobile apps",
    stack: "React Native, Flutter",
    detail: "iOS and Android applications with the same discipline as the systems behind them.",
  },
  {
    icon: PenLine,
    id: "ui-ux-design",
    title: "UI / UX design",
    stack: "User-centered design",
    detail: "Interfaces that are clear on first use and still make sense after the hundredth.",
  },
  {
    icon: Cloud,
    id: "cloud",
    title: "Cloud",
    stack: "AWS, Azure, GCP",
    detail: "Infrastructure sized for what you are shipping — secure, and ready to grow.",
  },
  {
    icon: Compass,
    id: "digital-marketing",
    title: "Digital marketing",
    stack: "Social media, content, ads",
    detail: "Social media marketing and content that helps local brands in Imphal, Thoubal and Manipur get seen and get enquiries.",
  },
  {
    icon: Compass,
    id: "consulting",
    title: "Consulting",
    stack: "Architecture and strategy",
    detail: "A practical plan when the stack, the scope, or the roadmap needs a decision.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Scope",
    body: "Outcome, timeline, and a fixed price are agreed before engineering starts.",
  },
  {
    n: "02",
    title: "Build",
    body: "Working software in 2–4 week sprints, reviewed with you as each slice ships.",
  },
  {
    n: "03",
    title: "Handover",
    body: "Repository, accounts, and documentation transfer to you. The code is yours.",
  },
];

const PRINCIPLES = [
  { title: "Fast delivery", body: "2–4 week sprints. You see working software, not a slide deck." },
  { title: "Secure and scalable", body: "Enterprise-grade architecture, including for teams that are still small." },
  { title: "Modern stack", body: "Current tools, chosen because they fit the product." },
  { title: "Fixed pricing", body: "Scope, cost, and timeline are set before the first line is written." },
  { title: "Code ownership", body: "You own everything we build — repositories, accounts, and access." },
];

const STACK = ["React", "Next.js", "Node.js", "React Native", "Flutter", "TypeScript", "AWS", "Azure", "GCP"];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    const tick = () => setTime(format());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ? `${time} IST` : "IST"}</span>;
}

function Inquiry() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();
    if (name.length < 2) {
      setError("Add your name.");
      setStatus("");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid work email.");
      setStatus("");
      return;
    }
    if (note.length < 8) {
      setError("Describe the product or system you need.");
      setStatus("");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\n\n${note}`);
    window.location.href = `mailto:hello@hemba.io?subject=${subject}&body=${body}`;
    setStatus("Opening your mail app. If it doesn’t, write to hello@hemba.io.");
  };

  const field =
    "mt-2 w-full border border-line bg-bg px-3 py-3 text-base text-fg outline-none transition-colors duration-200 focus:border-accent";

  return (
    <form onSubmit={submit} className="flex flex-col gap-5 border border-line bg-surface p-6 sm:p-8" noValidate>
      <div>
        <h3 className="text-lg font-medium text-fg">Request a proposal</h3>
        <p className="mt-1 text-sm text-muted">We reply with scope, timeline, and a fixed price.</p>
      </div>
      <label className="text-sm text-muted">
        Name
        <input name="name" autoComplete="name" required className={field} />
      </label>
      <label className="text-sm text-muted">
        Work email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>
      <label className="text-sm text-muted">
        Company
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="text-sm text-muted">
        What do you need built?
        <textarea name="note" required rows={4} className={`${field} resize-none`} />
      </label>
      {error ? (
        <p className="text-sm text-accent" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
      >
        Request a proposal
        <ArrowUpRight className="size-4" aria-hidden />
      </button>
      <p className="text-sm text-muted">
        Sending opens your mail app — your details go to hello@hemba.io and are used only to reply to this
        inquiry. See our{" "}
        <a href="/privacy" className="text-fg underline decoration-accent underline-offset-4 hover:text-accent">
          Privacy Policy
        </a>
        .
      </p>
      <p className="min-h-5 text-sm text-muted" aria-live="polite">
        {status}
      </p>
    </form>
  );
}

const PIXEL: Record<string, string[]> = {
  h: ["10000", "10000", "11110", "10010", "10010", "10010", "10010"],
  e: ["00000", "00000", "01110", "10000", "11110", "10000", "01110"],
  m: ["00000", "00000", "11011", "10101", "10101", "10101", "10001"],
  b: ["10000", "10000", "11110", "10010", "10010", "10010", "11110"],
  a: ["00000", "00000", "01110", "00010", "01111", "10010", "01110"],
  ".": ["00", "00", "00", "00", "00", "11", "11"],
};

function PixelWordmark() {
  const glyphs = ["h", "e", "m", "b", "a", "."];
  const cells: { x: number; y: number; accent: boolean }[] = [];
  let x = 0;
  for (const glyph of glyphs) {
    const rows = PIXEL[glyph];
    rows.forEach((row, y) => {
      [...row].forEach((bit, i) => {
        if (bit === "1") cells.push({ x: x + i, y, accent: glyph === "." });
      });
    });
    x += rows[0].length + (glyph === "a" ? 2 : 1);
  }
  const width = x - 1;

  return (
    <svg viewBox={`0 0 ${width} 7`} className="footer-mark" aria-hidden="true">
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="1"
          height="1"
          className={cell.accent ? "fill-accent" : "fill-current"}
        />
      ))}
    </svg>
  );
}

export function Landing() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = bar.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      el.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = NAV.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@hemba.io");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-bg text-fg">
      <div ref={bar} className="fixed inset-x-0 top-0 z-50 h-px origin-left scale-x-0 bg-accent" />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg shadow-[0_1px_0_0_var(--color-line)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-serif text-2xl leading-none text-fg">
            hemba<span className="text-accent">.</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group flex min-h-11 flex-col justify-center"
                aria-current={active === item.id ? "true" : undefined}
              >
                <span className={active === item.id ? "text-sm text-fg" : "text-sm text-muted transition-colors duration-200 group-hover:text-fg"}>
                  {item.label}
                </span>
                <span
                  className={
                    active === item.id
                      ? "h-px origin-left scale-x-100 bg-accent transition-transform duration-200"
                      : "h-px origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100"
                  }
                />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden min-h-11 items-center bg-accent px-4 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96] sm:inline-flex"
            >
              Start a project
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center border border-line text-fg md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="min-h-[calc(100dvh-4.25rem)] border-t border-line bg-bg px-5 py-4 md:hidden" aria-label="Mobile">
            {NAV.map((item) => (
              <a key={item.id} href={item.href} className="flex min-h-11 items-center text-fg" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#contact" className="flex min-h-11 items-center text-accent" onClick={() => setOpen(false)}>
              Start a project
            </a>
            <a href="/privacy" className="flex min-h-11 items-center text-muted" onClick={() => setOpen(false)}>
              Privacy
            </a>
          </nav>
        ) : null}
      </header>

      <main id="content">
        <section id="top" className="mx-auto max-w-6xl px-5 pt-28 pb-16 lg:pt-32">
          <div className="max-w-3xl">
            <p className="rise rise-1 text-sm text-muted">Website, software & marketing company · Thoubal, Manipur</p>
            <h1 className="rise rise-2 mt-4 max-w-xl text-4xl font-medium tracking-tight text-balance text-fg sm:text-5xl">
              Websites, software & marketing for Manipur businesses.
            </h1>
            <p className="rise rise-3 mt-5 max-w-lg text-base text-pretty text-muted sm:text-lg">
              Hemba designs and builds websites, custom software, mobile apps and ERP systems, and runs digital marketing for businesses in Thoubal, Imphal and across Manipur. You own the code.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                Start a project
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-11 items-center border border-line px-5 text-sm text-fg transition-colors duration-200 hover:border-fg"
              >
                View services
              </a>
            </div>
            <dl className="rise rise-5 mt-10 grid grid-cols-3 border-t border-line">
              <div className="border-r border-line py-4 pr-3">
                <dt className="text-xs text-muted">Sprints</dt>
                <dd className="mt-1 text-sm font-medium text-fg">2–4 weeks</dd>
              </div>
              <div className="border-r border-line px-3 py-4">
                <dt className="text-xs text-muted">Pricing</dt>
                <dd className="mt-1 text-sm font-medium text-fg">Fixed</dd>
              </div>
              <div className="py-4 pl-3">
                <dt className="text-xs text-muted">Ownership</dt>
                <dd className="mt-1 text-sm font-medium text-fg">Yours</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="border-y border-line" aria-label="Technologies">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 text-xs tracking-wide text-muted uppercase">Technologies</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {STACK.map((item) => (
                <li key={item} className="text-sm text-fg">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">Website, software & marketing services</h2>
            <p className="mt-3 text-muted">
              From a business website to custom software, ERP systems and social media marketing — every project ships with a written scope and fixed price.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                id={`service-${service.id}`}
                className={`group scroll-mt-24 border border-line bg-bg p-5 transition-colors duration-200 hover:border-accent lg:col-span-2`}
              >
                <service.icon className="size-5 text-accent" aria-hidden />
                <h3 className="mt-4 text-lg font-medium text-fg">{service.title}</h3>
                <p className="mt-1 text-sm text-accent">{service.stack}</p>
                <p className="mt-3 text-sm text-muted">{service.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">How we work</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n} className="border border-line p-5">
                  <p className="text-sm text-accent">{step.n}</p>
                  <h3 className="mt-3 text-lg font-medium text-fg">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PRINCIPLES.map((item) => (
                <li key={item.title} className="border border-line p-5 transition-colors duration-200 hover:bg-surface">
                  <h3 className="text-sm font-medium text-fg">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="company" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-2">
            <div>
              <p className="text-sm text-muted">Company</p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-fg sm:text-4xl">A website, software & marketing company in Manipur.</h2>
              <p className="mt-4 max-w-lg text-muted">
                Hemba helps businesses in Thoubal, Imphal and across Manipur grow online — websites, custom software, mobile apps, ERP systems and digital marketing. Our products include HeDesk, clinic management software at hedesk.help. Founded and led by Sanasam Hemba Singh.
              </p>
            </div>
            <dl className="grid content-start gap-px border border-line bg-line sm:grid-cols-2">
              <div className="bg-bg p-5">
                <dt className="text-xs text-muted">Founder</dt>
                <dd className="mt-2 text-fg">Hemba Sanasam, Founder & CEO</dd>
              </div>
              <div className="bg-bg p-5">
                <dt className="text-xs text-muted">Focus</dt>
                <dd className="mt-2 text-fg">Websites, software, marketing</dd>
              </div>
              <div className="bg-bg p-5">
                <dt className="text-xs text-muted">Email</dt>
                <dd className="mt-2">
                  <a href="mailto:hello@hemba.io" className="text-fg transition-colors duration-200 hover:text-accent">
                    hello@hemba.io
                  </a>
                </dd>
              </div>
              <div className="bg-bg p-5">
                <dt className="text-xs text-muted">Office</dt>
                <dd className="mt-2 text-fg">Thoubal, Manipur, India</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">Start a project</h2>
              <p className="mt-4 max-w-md text-muted">
                Tell us what you need built. We reply with a fixed scope — timeline, price, and what you will own at handover.
              </p>
              <a href="mailto:hello@hemba.io" className="mt-8 inline-block text-2xl text-fg transition-colors duration-200 hover:text-accent sm:text-3xl">
                hello@hemba.io
              </a>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-sm text-fg transition-colors duration-200 hover:border-fg"
                >
                  {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                  {copied ? "Copied" : "Copy email"}
                </button>
                <a href="tel:+916009419961" className="inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-fg">
                  +91 60094 19961
                </a>
              </div>
              <p className="mt-8 max-w-xs text-sm text-muted">Sabantongba Awang Leikai, Thoubal, Manipur, India</p>
            </div>
            <Inquiry />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl text-fg">
              hemba<span className="text-accent">.</span>
            </p>
            <p className="mt-2 text-sm text-muted">Websites, software & marketing in Manipur.</p>
          </div>
          <div>
            <p className="text-sm font-medium text-fg">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a href={`#service-${service.id}`} className="transition-colors duration-200 hover:text-fg">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-fg">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="#approach" className="transition-colors duration-200 hover:text-fg">
                  Approach
                </a>
              </li>
              <li>
                <a href="#company" className="transition-colors duration-200 hover:text-fg">
                  Company
                </a>
              </li>
              <li>
                <a href="https://portfolio.hembas.site" className="transition-colors duration-200 hover:text-fg">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="https://hedesk.help" className="transition-colors duration-200 hover:text-fg">
                  HeDesk — clinic software
                </a>
              </li>
              <li>
                <a href="/privacy" className="transition-colors duration-200 hover:text-fg">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors duration-200 hover:text-fg">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-fg">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="mailto:hello@hemba.io" className="transition-colors duration-200 hover:text-fg">
                  hello@hemba.io
                </a>
              </li>
              <li>
                <a href="tel:+916009419961" className="transition-colors duration-200 hover:text-fg">
                  +91 60094 19961
                </a>
              </li>
              <li>Thoubal, Manipur</li>
            </ul>
          </div>
        </div>
        <div className="overflow-hidden border-t border-line px-3 py-4 sm:px-5">
          <PixelWordmark />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-line px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 hemba.{" "}
            <a href="/privacy" className="transition-colors duration-200 hover:text-fg">
              Privacy
            </a>
          </p>
          <Clock />
        </div>
      </footer>
    </div>
  );
}
