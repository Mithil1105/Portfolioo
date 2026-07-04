export function Manifesto() {
  return (
    <section className="px-6 md:px-10 py-24 grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground sticky top-24">
          §02 — Method
        </div>
      </div>
      <div className="col-span-12 md:col-span-9 font-display text-[clamp(1.8rem,3.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em] text-balance">
        <p>
          I don't believe in the <em className="italic">demo</em>. I believe in the
          <span style={{ color: "var(--acid)", padding: "0 0.15em" }}>residue</span>
          — what survives the deploy, the audit, and the 2&nbsp;a.m. incident.
        </p>
        <p className="mt-6 text-[clamp(1rem,1.4vw,1.4rem)] text-muted-foreground font-sans leading-relaxed max-w-2xl">
          The work below is built, not mocked. It travels between domains — a schema becomes an API
          becomes an interface becomes a user who never has to think about it. Discipline is a
          hallway, not a house.
        </p>
      </div>
    </section>
  );
}
