// Plain anchors (full-page navigation) — reliable across the site.
// The template's client-side <Link> navigation was intercepting clicks
// without navigating, which left every internal link dead.
export function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "color-mix(in oklab, var(--paper) 82%, transparent)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid color-mix(in oklab, var(--ink) 12%, transparent)",
      }}
    >
      <div
        className="flex items-center justify-between px-6 md:px-10 py-5 text-[11px] uppercase tracking-[0.22em] font-mono"
        style={{ color: "var(--ink)" }}
      >
        <a href="/#top" className="font-display text-base normal-case tracking-normal">
          Mithil Mistry<span style={{ color: "var(--acid)" }}>.</span>
        </a>
        <div className="hidden md:flex gap-8">
          <a href="/#work">Work</a>
          <a href="/projects">Projects</a>
          <a href="/research">Research</a>
          <a href="/#contact">Contact</a>
          <a href="/cv">CV ↗</a>
        </div>
        <div className="font-mono">
          <span className="opacity-70">N 23.022 · E 72.571</span>
        </div>
      </div>
    </nav>
  );
}
