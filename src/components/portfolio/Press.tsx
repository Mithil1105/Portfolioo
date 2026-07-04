const QUOTES = [
  { q: "Plant Disease Classification with Spectral Signature Taxonomy & Analysis Software (SSTAS).", src: "Software Impacts · Elsevier (ESCI)" },
  { q: "Symptom-Based Early Detection via AI-Driven CNN+KNN Fusion Software (ACKFS).", src: "Software Impacts · Elsevier (Q2)" },
  { q: "Automated Detection of Potholes Using Deep Learning.", src: "ICICT 2025 · Springer · London" },
  { q: "Anomaly Detection in Industrial Machines Using Echo State Networks.", src: "ICT for Sustainable Dev. · Springer · Goa" },
  { q: "Spectral Analysis of Lime Leaves: Advancing Lyme Disease Detection.", src: "3rd WCISBM · Springer · Bangkok" },
  { q: "Obesity Level Prediction Using Machine Learning.", src: "ICICT 2025 · Springer · London" },
];

export function Press() {
  return (
    <section id="press" className="px-6 md:px-10 py-24 bg-foreground text-background">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] mb-10 opacity-70">
        §04 — Published work · seven peer-reviewed papers, Elsevier &amp; Springer
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
        {QUOTES.map((p, i) => (
          <li key={i}>
            <p className="font-display italic text-[clamp(1.4rem,2.4vw,2.4rem)] leading-[1.15] text-balance">
              “{p.q}”
            </p>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--acid)" }}>
              — {p.src}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-14 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em]">
        <a
          href="/research"
          className="border border-background px-5 py-3 hover:bg-background hover:text-foreground transition-colors"
        >
          Learn more — full research ↘
        </a>
        <span className="opacity-60 hidden md:inline">2 journals · 5 conferences</span>
      </div>
    </section>
  );
}
