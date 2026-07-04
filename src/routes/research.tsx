import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { breadcrumbSchema, scholarlyArticlesSchema, type ScholarlyPaper } from "@/lib/schema";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";

const RESEARCH_TITLE = "Research — Mithil Mistry";
const RESEARCH_DESCRIPTION =
  "Seven peer-reviewed papers by Mithil Mistry across Elsevier and Springer venues in machine learning, computer vision and applied AI.";

export const Route = createFileRoute("/research")({
  component: Research,
  head: () =>
    buildPageHead({
      title: RESEARCH_TITLE,
      description: RESEARCH_DESCRIPTION,
      path: "/research",
      jsonLd: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
        ]),
        ...scholarlyArticlesSchema(ALL_PAPERS),
      ],
    }),
});

type Paper = ScholarlyPaper & { n: string; status: string };

export const JOURNALS: Paper[] = [
  {
    n: "J1", kind: "Journal",
    title: "Plant Disease Classification with Spectral Signature Taxonomy & Analysis Software (SSTAS)",
    venue: "Software Impacts · Elsevier · Web of Science ESCI · IF 1.3 · Q3",
    authors: "H. Jayswal, H. Desai, H. Vakani, M. Mistry, N. Dubey et al.",
    year: "2025", status: "Accepted",
  },
  {
    n: "J2", kind: "Journal",
    title: "Symptom-Based Early Detection & Classification of Plant Diseases Using AI-Driven CNN+KNN Fusion Software (ACKFS)",
    venue: "Software Impacts · Elsevier · IF 1.5 · Q2",
    authors: "H. Jayswal, H. Desai, H. Vakani, M. Mistry, N. Dubey.",
    year: "2025", status: "Published",
  },
];

export const CONFERENCES: Paper[] = [
  {
    n: "C1", kind: "Conference",
    title: "Automated Detection of Potholes Using Deep Learning",
    venue: "ICICT 2025 · Springer · London",
    authors: "M. Mistry, H. Vakani, M. Patel, H. Jayswal et al.",
    year: "Feb 2025", status: "Presented",
  },
  {
    n: "C2", kind: "Conference",
    title: "Obesity Level Prediction Using Machine Learning",
    venue: "ICICT 2025 · Springer · London",
    authors: "H. Vakani, M. Mistry, N. Sharma, H. Jayswal et al.",
    year: "Feb 2025", status: "Presented",
  },
  {
    n: "C3", kind: "Conference",
    title: "Spectral Analysis of Lime Leaves: Advancing Lyme Disease Detection Using ML & Spectrometry",
    venue: "3rd World Conf. on Information Systems for Business Management · Springer · Bangkok",
    authors: "A. Nath, H. Vakani, H. Jayswal, N. Dubey et al.",
    year: "Sep 2024", status: "Presented",
  },
  {
    n: "C4", kind: "Conference",
    title: "Anomaly Detection in Industrial Machines Using Echo State Networks",
    venue: "Intl. Conf. on ICT for Sustainable Development · Springer · Goa",
    authors: "M. Patel, M. Mistry, H. Vakani, S. Patel et al.",
    year: "Jul 2025", status: "Accepted",
  },
  {
    n: "C5", kind: "Conference",
    title: "Predictive Analysis of Apple Stock Trends Using LSTM Models",
    venue: "CTMA 2025 · Springer · Pune",
    authors: "N. Sharma, H. Vakani, M. Mistry, H. Jayswal et al.",
    year: "Feb–Mar 2025", status: "Submitted",
  },
];

const ALL_PAPERS: ScholarlyPaper[] = [...JOURNALS, ...CONFERENCES];

function PaperList({ papers }: { papers: Paper[] }) {
  return (
    <ul className="divide-y divide-foreground/20 border-y border-foreground/20">
      {papers.map((p) => (
        <li key={p.n} className="group grid grid-cols-12 gap-x-3 md:gap-x-6 py-7 md:py-9 items-baseline">
          <span className="col-span-2 md:col-span-1 font-mono text-xs">{p.n}</span>
          <article className="col-span-10 md:col-span-8">
            <h3 className="font-display text-[clamp(1.3rem,2.6vw,2.1rem)] leading-[1.08] tracking-[-0.01em] group-hover:italic">
              {p.title}
            </h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{p.venue}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {p.authors.split("M. Mistry").map((part, i, arr) =>
                i < arr.length - 1
                  ? <span key={i}>{part}<strong style={{ color: "var(--ink)" }}>M. Mistry</strong></span>
                  : <span key={i}>{part}</span>
              )}
            </p>
          </article>
          <div className="col-span-12 md:col-span-3 md:text-right mt-3 md:mt-0">
            <div className="font-mono text-xs">{p.year}</div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--acid)" }}>
              {p.status}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Research() {
  return (
    <div className="grain relative bg-background text-foreground">
      <Nav />
      <main className="pt-28">
        {/* header */}
        <header className="px-6 md:px-10 pb-10 border-b border-foreground/20">
          <div className="flex items-start justify-between text-[11px] font-mono uppercase tracking-[0.22em]">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">↖ Index</a>
            <div className="text-right">Seven papers · Elsevier &amp; Springer</div>
          </div>
          <h1 className="sr-only">Research by Mithil Mistry</h1>
          <p className="mt-8 font-display leading-[0.85] tracking-[-0.03em] text-[clamp(3rem,11vw,12rem)]" aria-hidden="true">
            Published <em className="italic" style={{ color: "var(--ink-soft)" }}>work</em>.
          </p>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground text-balance">
            Peer-reviewed work in machine learning, computer vision and applied AI — two journal
            papers in Elsevier's <em className="italic">Software Impacts</em> and five Springer
            conference papers across London, Bangkok, Goa and Pune.
          </p>
        </header>

        {/* Journals */}
        <section aria-labelledby="research-journals" className="px-6 md:px-10 py-16 md:py-20 border-b border-foreground/20">
          <div className="flex items-end justify-between mb-8">
            <h2 id="research-journals" className="font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-none tracking-[-0.02em]">
              <span className="italic" style={{ color: "var(--ink-soft)" }}>§A</span> &nbsp;Journals
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hidden md:block">02 entries</span>
          </div>
          <PaperList papers={JOURNALS} />
        </section>

        {/* Conferences */}
        <section aria-labelledby="research-conferences" className="px-6 md:px-10 py-16 md:py-20">
          <div className="flex items-end justify-between mb-8">
            <h2 id="research-conferences" className="font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-none tracking-[-0.02em]">
              <span className="italic" style={{ color: "var(--ink-soft)" }}>§B</span> &nbsp;Conferences
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hidden md:block">05 entries</span>
          </div>
          <PaperList papers={CONFERENCES} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
