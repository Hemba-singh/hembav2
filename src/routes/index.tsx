import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing";

const TITLE = "Hemba — Website Development, Software & Marketing in Manipur";
const DESCRIPTION =
  "Hemba builds websites, custom software and marketing for businesses in Thoubal, Imphal & Manipur — websites, apps, ERP systems and social media.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "Hemba",
  alternateName: "hemba.",
  url: "https://www.hembas.site/",
  logo: "https://www.hembas.site/favicon.svg",
  image: "https://www.hembas.site/og.jpg",
  description: DESCRIPTION,
  email: "hello@hemba.io",
  telephone: "+91 60094 19961",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thoubal",
    addressRegion: "Manipur",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Thoubal" },
    { "@type": "City", name: "Imphal" },
    { "@type": "State", name: "Manipur" },
    { "@type": "Country", name: "India" },
  ],
  founder: { "@type": "Person", name: "Sanasam Hemba Singh" },
  brand: [
    { "@type": "Brand", name: "HeDesk", url: "https://hedesk.help" },
    { "@type": "Brand", name: "HAI Labs" },
    { "@type": "Brand", name: "Northex Dynamics" },
  ],
  sameAs: ["https://portfolio.hembas.site", "https://hedesk.help"],
  makesOffer: [
    "Website development",
    "Custom software development",
    "Mobile app development",
    "ERP and business systems",
    "Digital marketing and social media marketing",
    "UI/UX design",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, provider: { "@type": "Organization", name: "Hemba" } },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://www.hembas.site/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: Home,
});

function Home() {
  return <Landing />;
}
