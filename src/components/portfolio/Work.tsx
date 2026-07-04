// Set `link` to each project's live URL (or repo). Leave as "" to fall back to
// the full Projects page. target=_blank opens external links in a new tab.
const WORKS = [
  { n: "01", year: "2025", title: "PesoWise", tag: "SaaS", link: "https://pesowise.unimisk.com/",
    note: "Role-based expense & petty-cash platform with Gemini-powered natural-language parsing via Supabase Edge Functions. Row-Level Security, multi-user workflows, 500+ users." },
  { n: "02", year: "2026", title: "Vibrant Gujarat", tag: "Civic / Kiosks", link: "https://oathkiosk.amitfibredecor.com/",
    note: "Visitor-facing digital products across two conferences — an Oath Kiosk (1,200+ visitors), the Rashi Tree experience (1,500+ visitors) and a footfall-analytics solution." },
  { n: "03", year: "2025", title: "Ops Central", tag: "Inventory", link: "https://ops-central.unimisk.com/",
    note: "Scalable inventory workflow — stock check-in/out, product-image verification, barcode generation & scanning over a warehouse-to-bin hierarchy with multi-organisation separation." },
  { n: "04", year: "2024", title: "Landslide Detection", tag: "ML / Geospatial", link: "",
    note: "Geospatial landslide-detection model built and tuned with Python, scikit-learn and TensorFlow, reaching 85% accuracy on field data." },
  { n: "05", year: "2025", title: "Anathema", tag: "Game", link: "https://anathema.byteosaurus.com/",
    note: "A multiplayer taboo-style word game — secret words, restricted clues, team rounds and competitive scoring, with Pass & Play and live two-device gameplay." },
  { n: "06", year: "2025", title: "ServiceWise", tag: "Fleet SaaS", link: "https://servicewise.unimisk.com/",
    note: "Fleet & transport operations platform: vehicle, driver, project, booking and service management with role-aware status, allocation, compliance and operational dashboards." },
];

export function Work() {
  return (
    <section id="work" className="px-6 md:px-10 py-24">
      <div className="flex items-end justify-between mb-12">
        <h2 className="font-display text-[clamp(2.2rem,7vw,6rem)] leading-[0.9] tracking-[-0.02em]">
          Selected work, <em className="italic">loosely sorted.</em>
        </h2>
        <a href="/projects" className="font-mono text-[11px] uppercase tracking-[0.22em] hidden md:block border-b border-foreground/40 hover:border-foreground transition-colors">
          All 22 projects ↗
        </a>
      </div>

      <ul className="divide-y divide-foreground/20 border-y border-foreground/20">
        {WORKS.map((w) => {
          const href = w.link || "/projects";
          const external = w.link.startsWith("http");
          return (
            <li key={w.n} className="group">
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="grid grid-cols-12 gap-x-3 md:gap-x-4 py-6 md:py-8 items-baseline"
              >
                <span className="col-span-1 font-mono text-xs">{w.n}</span>
                <span className="col-span-9 md:col-span-7 font-display italic text-[clamp(1.6rem,3.6vw,3.2rem)] leading-none group-hover:translate-x-2 transition-transform">
                  {w.title}
                  <span className="ml-3 align-middle text-[0.4em] not-italic font-mono uppercase tracking-[0.18em] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 inline-block transition-all" style={{ color: "var(--acid)" }}>
                    {external ? "Visit ↗" : "View ↘"}
                  </span>
                </span>
                <span className="hidden md:block md:col-span-2 font-mono text-[11px] uppercase tracking-[0.18em]">{w.tag}</span>
                <span className="col-span-2 md:col-span-2 text-right font-mono text-xs">{w.year}</span>
                <p className="col-span-11 col-start-2 md:col-start-2 md:col-span-10 text-sm text-muted-foreground mt-2 md:mt-1 max-w-2xl">
                  {w.note}
                </p>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em]">
        <a
          href="/projects"
          className="border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors"
        >
          Learn more — all 22 projects ↘
        </a>
        <span className="text-muted-foreground hidden md:inline">SaaS · Games · ML · IoT</span>
      </div>
    </section>
  );
}
