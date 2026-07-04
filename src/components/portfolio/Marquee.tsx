const ITEMS = [
  { word: "Full-stack engineering", note: "eng." },
  { word: "SaaS platforms", note: "saas." },
  { word: "Machine learning", note: "ml." },
  { word: "Computer vision", note: "cv." },
  { word: "IoT & embedded", note: "iot." },
  { word: "Game development", note: "game." },
  { word: "ERP & automation", note: "erp." },
  { word: "Applied research", note: "res." },
];

/**
 * A quiet, paper-toned discipline ledger.
 * Outlined italic words on bone paper, separated by hairline rules,
 * with a tiny numeric index column. No black band, no marquee jolt.
 */
export function Marquee() {
  return (
    <section
      aria-label="Disciplines"
      className="relative border-y border-foreground/20 py-10 md:py-14"
    >
      {/* edge labels */}
      <div className="absolute top-3 left-6 md:left-10 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        §01 — Disciplines
      </div>
      <div className="absolute top-3 right-6 md:right-10 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        eight, for now
      </div>

      <ul className="px-6 md:px-10 mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {ITEMS.map((it, i) => (
          <li
            key={it.word}
            className="group flex items-baseline gap-5 py-3 md:py-4 border-b border-dotted border-foreground/30 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] w-8 shrink-0 text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>

            <span
              className="italic leading-none text-[clamp(2rem,5.5vw,4.2rem)] flex-1"
              style={{
                fontFamily: '"Cormorant Garamond", "Times New Roman", ui-serif, Georgia, serif',
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "var(--ink)",
              }}
            >
              {it.word}
            </span>

            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              /{it.note}
            </span>

            <span
              aria-hidden
              className="hidden md:inline-block w-2 h-2 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: "var(--acid)" }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
