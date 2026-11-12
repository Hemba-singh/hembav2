import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Menu, c as Compass, d as ArrowUpRight, i as PenLine, l as Cloud, o as Globe, r as Smartphone, s as Copy, t as X, u as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D-nez25G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		href: "#services",
		id: "services",
		label: "Services"
	},
	{
		href: "#approach",
		id: "approach",
		label: "Approach"
	},
	{
		href: "#company",
		id: "company",
		label: "Company"
	},
	{
		href: "#contact",
		id: "contact",
		label: "Contact"
	}
];
var SERVICES = [
	{
		icon: Globe,
		title: "Web development",
		stack: "React, Next.js, Node.js",
		detail: "Product sites, dashboards, and APIs built to stay fast under real use."
	},
	{
		icon: Smartphone,
		title: "Mobile apps",
		stack: "React Native, Flutter",
		detail: "iOS and Android applications with the same discipline as the systems behind them."
	},
	{
		icon: PenLine,
		title: "UI / UX design",
		stack: "User-centered design",
		detail: "Interfaces that are clear on first use and still make sense after the hundredth."
	},
	{
		icon: Cloud,
		title: "Cloud",
		stack: "AWS, Azure, GCP",
		detail: "Infrastructure sized for what you are shipping — secure, and ready to grow."
	},
	{
		icon: Compass,
		title: "Consulting",
		stack: "Architecture and strategy",
		detail: "A practical plan when the stack, the scope, or the roadmap needs a decision."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Scope",
		body: "Outcome, timeline, and a fixed price are agreed before engineering starts."
	},
	{
		n: "02",
		title: "Build",
		body: "Working software in 2–4 week sprints, reviewed with you as each slice ships."
	},
	{
		n: "03",
		title: "Handover",
		body: "Repository, accounts, and documentation transfer to you. The code is yours."
	}
];
var PRINCIPLES = [
	{
		title: "Fast delivery",
		body: "2–4 week sprints. You see working software, not a slide deck."
	},
	{
		title: "Secure and scalable",
		body: "Enterprise-grade architecture, including for teams that are still small."
	},
	{
		title: "Modern stack",
		body: "Current tools, chosen because they fit the product."
	},
	{
		title: "Fixed pricing",
		body: "Scope, cost, and timeline are set before the first line is written."
	},
	{
		title: "Code ownership",
		body: "You own everything we build — repositories, accounts, and access."
	}
];
var STACK = [
	"React",
	"Next.js",
	"Node.js",
	"React Native",
	"Flutter",
	"TypeScript",
	"AWS",
	"Azure",
	"GCP"
];
function Clock() {
	const [time, setTime] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const format = () => new Intl.DateTimeFormat("en-IN", {
			timeZone: "Asia/Kolkata",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		}).format(/* @__PURE__ */ new Date());
		const tick = () => setTime(format());
		tick();
		const id = window.setInterval(tick, 3e4);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "tabular-nums",
		children: time ? `${time} IST` : "IST"
	});
}
function Inquiry() {
	const [status, setStatus] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const submit = (event) => {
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
	const field = "mt-2 w-full border border-line bg-bg px-3 py-3 text-base text-fg outline-none transition-colors duration-200 focus:border-accent";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "flex flex-col gap-5 border border-line bg-surface p-6 sm:p-8",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-medium text-fg",
				children: "Request a proposal"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "We reply with scope, timeline, and a fixed price."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					autoComplete: "name",
					required: true,
					className: field
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Work email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "email",
					type: "email",
					autoComplete: "email",
					required: true,
					className: field
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Company", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "company",
					autoComplete: "organization",
					className: field
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["What do you need built?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "note",
					required: true,
					rows: 4,
					className: `${field} resize-none`
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-accent",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				className: "inline-flex min-h-11 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]",
				children: ["Request a proposal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
					className: "size-4",
					"aria-hidden": true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "min-h-5 text-sm text-muted",
				"aria-live": "polite",
				children: status
			})
		]
	});
}
var PIXEL = {
	h: [
		"10000",
		"10000",
		"11110",
		"10010",
		"10010",
		"10010",
		"10010"
	],
	e: [
		"00000",
		"00000",
		"01110",
		"10000",
		"11110",
		"10000",
		"01110"
	],
	m: [
		"00000",
		"00000",
		"11011",
		"10101",
		"10101",
		"10101",
		"10001"
	],
	b: [
		"10000",
		"10000",
		"11110",
		"10010",
		"10010",
		"10010",
		"11110"
	],
	a: [
		"00000",
		"00000",
		"01110",
		"00010",
		"01111",
		"10010",
		"01110"
	],
	".": [
		"00",
		"00",
		"00",
		"00",
		"00",
		"11",
		"11"
	]
};
function PixelWordmark() {
	const glyphs = [
		"h",
		"e",
		"m",
		"b",
		"a",
		"."
	];
	const cells = [];
	let x = 0;
	for (const glyph of glyphs) {
		const rows = PIXEL[glyph];
		rows.forEach((row, y) => {
			[...row].forEach((bit, i) => {
				if (bit === "1") cells.push({
					x: x + i,
					y,
					accent: glyph === "."
				});
			});
		});
		x += rows[0].length + (glyph === "a" ? 2 : 1);
	}
	const width = x - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: `0 0 ${width} 7`,
		className: "footer-mark",
		"aria-hidden": "true",
		children: cells.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: cell.x,
			y: cell.y,
			width: "1",
			height: "1",
			className: cell.accent ? "fill-accent" : "fill-current"
		}, `${cell.x}-${cell.y}`))
	});
}
function Landing() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const bar = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		const nodes = NAV.map((item) => document.getElementById(item.id)).filter((node) => Boolean(node));
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible?.target.id) setActive(visible.target.id);
		}, {
			rootMargin: "-45% 0px -45% 0px",
			threshold: [.1, .4]
		});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: bar,
				className: "fixed inset-x-0 top-0 z-50 h-px origin-left scale-x-0 bg-accent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-ink",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "font-serif text-2xl leading-none text-fg",
							children: ["hemba", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-6 md:flex",
							"aria-label": "Primary",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: item.href,
								className: "group flex min-h-11 flex-col justify-center",
								"aria-current": active === item.id ? "true" : void 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: active === item.id ? "text-sm text-fg" : "text-sm text-muted transition-colors duration-200 group-hover:text-fg",
									children: item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: active === item.id ? "h-px origin-left scale-x-100 bg-accent transition-transform duration-200" : "h-px origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100" })]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: "hidden min-h-11 items-center bg-accent px-4 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96] sm:inline-flex",
								children: "Start a project"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "inline-flex size-11 items-center justify-center border border-line text-fg md:hidden",
								"aria-expanded": open,
								"aria-controls": "mobile-nav",
								onClick: () => setOpen((value) => !value),
								children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: open ? "Close menu" : "Open menu"
								})]
							})]
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					id: "mobile-nav",
					className: "border-t border-line px-5 py-2 md:hidden",
					"aria-label": "Mobile",
					children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "flex min-h-11 items-center text-fg",
						onClick: () => setOpen(false),
						children: item.label
					}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#contact",
						className: "flex min-h-11 items-center text-accent",
						onClick: () => setOpen(false),
						children: "Start a project"
					})]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "top",
						className: "mx-auto max-w-6xl px-5 pt-28 pb-16 lg:pt-32",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rise rise-1 text-sm text-muted",
									children: "Software company · Thoubal, India"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "rise rise-2 mt-4 max-w-xl text-4xl font-medium tracking-tight text-balance text-fg sm:text-5xl",
									children: "Custom software, delivered on a fixed scope."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rise rise-3 mt-5 max-w-lg text-base text-pretty text-muted sm:text-lg",
									children: "hemba. designs and builds web applications, mobile apps, and cloud systems for startups and enterprises. Drone technology and AI software included. You own the code."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rise rise-4 mt-8 flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#contact",
										className: "inline-flex min-h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]",
										children: ["Start a project", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											className: "size-4",
											"aria-hidden": true
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#services",
										className: "inline-flex min-h-11 items-center border border-line px-5 text-sm text-fg transition-colors duration-200 hover:border-fg",
										children: "View services"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "rise rise-5 mt-10 grid grid-cols-3 border-t border-line",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-r border-line py-4 pr-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-xs text-muted",
												children: "Sprints"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm font-medium text-fg",
												children: "2–4 weeks"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-r border-line px-3 py-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-xs text-muted",
												children: "Pricing"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm font-medium text-fg",
												children: "Fixed"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-4 pl-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-xs text-muted",
												children: "Ownership"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "mt-1 text-sm font-medium text-fg",
												children: "Yours"
											})]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-y border-line",
						"aria-label": "Technologies",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:gap-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "shrink-0 text-xs tracking-wide text-muted uppercase",
								children: "Technologies"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap gap-x-5 gap-y-2",
								children: STACK.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-sm text-fg",
									children: item
								}, item))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "services",
						className: "scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:py-28",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-3xl font-medium tracking-tight text-fg sm:text-4xl",
								children: "Services"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted",
								children: "Engagements run from a single product surface to the system around it. Every project ships with a written scope."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6",
							children: SERVICES.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: `group border border-line bg-bg p-5 transition-colors duration-200 hover:border-accent ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(service.icon, {
										className: "size-5 text-accent",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-lg font-medium text-fg",
										children: service.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-accent",
										children: service.stack
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted",
										children: service.detail
									})
								]
							}, service.title))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "approach",
						className: "scroll-mt-20 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-6xl px-5 py-20 sm:py-28",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-3xl font-medium tracking-tight text-fg sm:text-4xl",
									children: "How we work"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-10 grid gap-4 md:grid-cols-3",
									children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "border border-line p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-accent",
												children: step.n
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-3 text-lg font-medium text-fg",
												children: step.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted",
												children: step.body
											})
										]
									}, step.n))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
									children: PRINCIPLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "border border-line p-5 transition-colors duration-200 hover:bg-surface",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-medium text-fg",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted",
											children: item.body
										})]
									}, item.title))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "company",
						className: "scroll-mt-20 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Company"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 text-3xl font-medium tracking-tight text-fg sm:text-4xl",
									children: "A software company in Manipur."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-lg text-muted",
									children: "hemba. helps businesses ship production software — web, mobile, cloud, and the systems around drone technology and AI. Founded and led by Hemba Sanasam."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "grid content-start gap-px border border-line bg-line sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-bg p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-xs text-muted",
											children: "Founder"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "mt-2 text-fg",
											children: "Hemba Sanasam, Founder & CEO"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-bg p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-xs text-muted",
											children: "Focus"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "mt-2 text-fg",
											children: "Custom software, drones, AI"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-bg p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-xs text-muted",
											children: "Email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "mt-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "mailto:hello@hemba.io",
												className: "text-fg transition-colors duration-200 hover:text-accent",
												children: "hello@hemba.io"
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-bg p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-xs text-muted",
											children: "Office"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "mt-2 text-fg",
											children: "Thoubal, Manipur, India"
										})]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "scroll-mt-20 border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-3xl font-medium tracking-tight text-fg sm:text-4xl",
									children: "Start a project"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-md text-muted",
									children: "Tell us what you need built. We reply with a fixed scope — timeline, price, and what you will own at handover."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:hello@hemba.io",
									className: "mt-8 inline-block text-2xl text-fg transition-colors duration-200 hover:text-accent sm:text-3xl",
									children: "hello@hemba.io"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: copyEmail,
										className: "inline-flex min-h-11 items-center gap-2 border border-line px-4 text-sm text-fg transition-colors duration-200 hover:border-fg",
										children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-accent" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied ? "Copied" : "Copy email"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:+916009419961",
										className: "inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-fg",
										children: "+91 60094 19961"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-8 max-w-xs text-sm text-muted",
									children: "Sabantongba Awang Leikai, Thoubal, Manipur, India"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inquiry, {})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-serif text-xl text-fg",
								children: ["hemba", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-accent",
									children: "."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "Custom software and digital products."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-fg",
								children: "Services"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted",
								children: SERVICES.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#services",
									className: "transition-colors duration-200 hover:text-fg",
									children: service.title
								}) }, service.title))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-fg",
								children: "Company"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#approach",
										className: "transition-colors duration-200 hover:text-fg",
										children: "Approach"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#company",
										className: "transition-colors duration-200 hover:text-fg",
										children: "About"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#contact",
										className: "transition-colors duration-200 hover:text-fg",
										children: "Contact"
									}) })
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-fg",
								children: "Contact"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-2 text-sm text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:hello@hemba.io",
										className: "transition-colors duration-200 hover:text-fg",
										children: "hello@hemba.io"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:+916009419961",
										className: "transition-colors duration-200 hover:text-fg",
										children: "+91 60094 19961"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Thoubal, Manipur" })
								]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden border-t border-line px-3 py-4 sm:px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PixelWordmark, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-6xl flex-col gap-2 border-t border-line px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 hemba." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {})]
					})
				]
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landing, {});
}
//#endregion
export { Home as component };
