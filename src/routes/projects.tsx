import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";

const PROJECTS_TITLE = "Projects — Mithil Mistry";
const PROJECTS_DESCRIPTION =
  "A complete index of work by Mithil Mistry — SaaS platforms, games, machine-learning models and embedded systems.";

export const Route = createFileRoute("/projects")({
  component: Projects,
  head: () => {
    const items = PROJECT_GROUPS.flatMap((g) =>
      g.items.map((w) => ({
        name: w.title,
        description: w.note,
        url: w.link,
      })),
    );
    return buildPageHead({
      title: PROJECTS_TITLE,
      description: PROJECTS_DESCRIPTION,
      path: "/projects",
      jsonLd: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
        itemListSchema(items),
      ],
    });
  },
});

type Item = { n: string; year: string; title: string; tag: string; stack: string; note: string; link?: string };
type Group = { label: string; sec: string; items: Item[] };

export const PROJECT_GROUPS: Group[] = [
  {
    label: "SaaS & Web",
    sec: "A",
    items: [
      { n: "01", year: "2025", title: "PesoWise", tag: "SaaS", stack: "React · TS · Supabase · Gemini", link: "https://pesowise.unimisk.com/",
        note: "Role-based expense & petty-cash platform with Gemini-powered natural-language parsing via Supabase Edge Functions. RLS, multi-user workflows, 500+ users." },
      { n: "02", year: "2026", title: "Vibrant Gujarat", tag: "Civic", stack: "Web · Kiosks · Analytics", link: "https://oathkiosk.amitfibredecor.com/",
        note: "Visitor-facing products across two conferences — Oath Kiosk (1,200+ visitors), Rashi Tree experience (1,500+ visitors) and a footfall-analytics solution." },
      { n: "03", year: "2025", title: "ServiceWise", tag: "Fleet SaaS", stack: "React · Supabase · PostgreSQL", link: "https://servicewise.unimisk.com/",
        note: "Fleet & transport operations — vehicle, driver, project, booking and service management with role-aware status, allocation, compliance and dashboards." },
      { n: "04", year: "2025", title: "Ops Central", tag: "Inventory", stack: "System Design · Barcode · Multi-org", link: "https://ops-central.unimisk.com/",
        note: "Scalable inventory workflow — stock check-in/out, product-image verification, barcode generation & scanning over a warehouse-to-bin hierarchy." },
      { n: "05", year: "2025", title: "TaskFlow", tag: "B2B", stack: "Web · Productivity", link: "https://taskflow.unimisk.com/",
        note: "B2B task management — create, organise, prioritise and track work across pending, active and completed stages with deadlines and structured visibility." },
      { n: "06", year: "2025", title: "ResuGo", tag: "Product", stack: "Web · Résumé Gen", link: "https://resugo.byteosaurus.com/",
        note: "Organises professional information into recruiter-friendly résumé sections and turns them into portfolio websites." },
      { n: "07", year: "2025", title: "Headless Shopify Storefront", tag: "E-commerce", stack: "React · TS · Shopify API",
        note: "Bespoke React storefront wired to Shopify — product, collection, cart, wishlist and checkout with route-based collection resolution and hosted checkout." },
      { n: "08", year: "2025", title: "Self-Hosted SaaS Infra", tag: "DevOps", stack: "Docker · Coolify · Nginx",
        note: "Self-hosted infrastructure for React + Supabase apps — protected routing, HTTPS, hardened auth, RLS, storage controls and incident-recovery workflows." },
      { n: "09", year: "2024", title: "Amit Fibre Decor", tag: "Web · Motion", stack: "React · Framer Motion · Leaflet.js", link: "https://amitfibredecor.com/",
        note: "Visually immersive site for a sculpture & decor company, with interactive maps, motion transitions and a brand-matched violet–white palette." },
      { n: "10", year: "2024", title: "DonateNow", tag: "Full-stack", stack: "MongoDB · React · Node", link: "https://github.com/Mithil1105/BloodDonation",
        note: "Blood-donation app with JWT authentication, SMS notifications and dedicated user & admin dashboards." },
      { n: "11", year: "2024", title: "ScoreWise", tag: "AI / NLP", stack: "React · Node · NLP", link: "https://scorewise.byteosaurus.com/",
        note: "Full-stack GRE AWA practice app — random topic generation, live timer, typing metrics and AI-driven feedback on essays." },
    ],
  },
  {
    label: "Games",
    sec: "B",
    items: [
      { n: "12", year: "2025", title: "Anathema", tag: "Real-time", stack: "Web · Multiplayer", link: "https://anathema.byteosaurus.com/",
        note: "Multiplayer taboo-style word game — secret words, restricted clues, team rounds and competitive scoring, with Pass & Play and live two-device play." },
      { n: "13", year: "2025", title: "MemeClash", tag: "Party", stack: "React · Multiplayer UX", link: "https://memeclash.vercel.app/",
        note: "Browser-based party game — Quick Play, lobbies, host-only room controls and a cyberpunk-comic visual system with motion-rich interfaces." },
      { n: "14", year: "2024", title: "3D Card Game", tag: "Unity", stack: "C# · Unity",
        note: "Two-player RNG card game with planned online multiplayer, built around game mechanics and turn logic." },
      { n: "15", year: "2023", title: "Cube Runner", tag: "Unity", stack: "C# · Unity", link: "https://mithil1105.github.io/Depth/",
        note: "3D immersive group project focused on game mechanics and team coordination." },
    ],
  },
  {
    label: "Machine Learning",
    sec: "C",
    items: [
      { n: "16", year: "2024", title: "Landslide Detection", tag: "Geospatial", stack: "Python · scikit-learn · TensorFlow",
        note: "Geospatial landslide-detection model built and tuned to 85% accuracy on field data during my time at Hidden Brains." },
      { n: "17", year: "2025", title: "Plant Disease (SSTAS / ACKFS)", tag: "Vision", stack: "CNN · KNN · Spectral",
        note: "Spectral plant-disease classification software — taxonomy analysis and CNN+KNN fusion — published in Elsevier's Software Impacts." },
      { n: "18", year: "2024", title: "Lime Disease Classification", tag: "Spectrometry", stack: "LSTM · BiLSTM · XGBoost",
        note: "Hybrid LSTM/RNN/BiLSTM + SVM/KNN/XGBoost models for lime-disease classification via spectrometry — 98.6% precision." },
    ],
  },
  {
    label: "IoT & Embedded",
    sec: "D",
    items: [
      { n: "19", year: "2025", title: "Nal Sarovar Restoration", tag: "Exhibit", stack: "Arduino · Relays · NeoPixels",
        note: "Interactive public exhibit — push-button inputs, 8-channel relay control for 220V bulbs, addressable LEDs and a five-digit display." },
      { n: "20", year: "2025", title: "Secret Language of Birds", tag: "Education", stack: "Raspberry Pi · Python · gpiozero",
        note: "Raspberry Pi bird-call exhibit syncing LED and sound — installed at Nal Sarovar, Thol Lake and Kevdi bird sanctuaries." },
      { n: "21", year: "2024", title: "WiFi Attendance Tracker", tag: "Mobile", stack: "Flutter · Firebase · Geolocation",
        note: "Fraud-resistant attendance system using GPS and Wi-Fi BSSID validation — submitted for the Smart India Hackathon." },
      { n: "22", year: "2023", title: "Embedded & ADAS Prototypes", tag: "Hardware", stack: "Arduino · Ultrasonic · PCB",
        note: "Smart-home automation, an emergency-braking ADAS prototype with ultrasonic detection, and PCB builds — fibre-optic mic, burglar alarm, water-level monitor." },
    ],
  },
];

function Projects() {
  return (
    <div className="grain relative bg-background text-foreground">
      <Nav />
      <main className="pt-28">
        {/* header */}
        <header className="px-6 md:px-10 pb-10 border-b border-foreground/20">
          <div className="flex items-start justify-between text-[11px] font-mono uppercase tracking-[0.22em]">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">↖ Index</a>
            <div className="text-right">22 entries / four domains</div>
          </div>
          <h1 className="sr-only">Projects by Mithil Mistry</h1>
          <p className="mt-8 font-display leading-[0.85] tracking-[-0.03em] text-[clamp(3rem,11vw,12rem)]" aria-hidden="true">
            Everything <em className="italic" style={{ color: "var(--ink-soft)" }}>built</em>,
            <br /> in one ledger.
          </p>
        </header>

        {PROJECT_GROUPS.map((g) => (
          <section key={g.sec} aria-labelledby={`projects-${g.sec}`} className="px-6 md:px-10 py-16 md:py-20 border-b border-foreground/20 last:border-b-0">
            <div className="flex items-end justify-between mb-8">
              <h2 id={`projects-${g.sec}`} className="font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-none tracking-[-0.02em]">
                <span className="italic" style={{ color: "var(--ink-soft)" }}>§{g.sec}</span> &nbsp;{g.label}
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hidden md:block">
                {g.items.length} entries
              </span>
            </div>

            <ul className="divide-y divide-foreground/20 border-y border-foreground/20">
              {g.items.map((w) => {
                const hasLink = !!w.link;
                const Title = hasLink ? "a" : "span";
                const titleProps = hasLink
                  ? { href: w.link, target: "_blank", rel: "noopener noreferrer" }
                  : {};
                return (
                  <li key={w.n} className="group">
                    <div className="grid grid-cols-12 gap-x-3 md:gap-x-4 py-6 md:py-7 items-baseline">
                      <span className="col-span-1 font-mono text-xs">{w.n}</span>
                      <Title
                        {...titleProps}
                        className="col-span-9 md:col-span-5 font-display italic text-[clamp(1.4rem,3vw,2.6rem)] leading-none group-hover:translate-x-2 transition-transform block"
                      >
                        {w.title}
                        {hasLink && (
                          <span className="ml-3 align-middle text-[0.4em] not-italic font-mono uppercase tracking-[0.18em] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 inline-block transition-all" style={{ color: "var(--acid)" }}>
                            Visit ↗
                          </span>
                        )}
                      </Title>
                      <span className="hidden md:block md:col-span-2 font-mono text-[11px] uppercase tracking-[0.18em]">{w.tag}</span>
                      <span className="hidden md:block md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{w.stack}</span>
                      <span className="col-span-2 md:col-span-1 text-right font-mono text-xs">{w.year}</span>
                      <p className="col-span-11 col-start-2 md:col-start-2 md:col-span-10 text-sm text-muted-foreground mt-2 md:mt-1 max-w-2xl">
                        {w.note}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
