export function Contact() {
  return (
    <section id="contact" className="px-6 md:px-10 py-32 relative">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] mb-6">§05 — Address</div>
          <h2 className="font-display text-[clamp(2.4rem,9vw,9rem)] leading-[0.85] tracking-[-0.03em]">
            Write a <em className="italic">letter</em>,<br/>
            not a <span style={{ color: "var(--acid)" }}>brief</span>.
          </h2>
        </div>
        <div className="col-span-12 md:col-span-4 flex flex-col justify-end gap-6">
          <a href="mailto:Mithil20056mistry@gmail.com" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Studio</div>
            <div className="font-display text-2xl group-hover:italic">Mithil20056mistry@gmail.com</div>
          </a>
          <a href="https://mithilmistry.tech/" target="_blank" rel="noopener" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Website</div>
            <div className="font-display text-2xl group-hover:italic">mithilmistry.tech</div>
          </a>
          <a href="https://github.com/Mithil1105" target="_blank" rel="noopener" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Code</div>
            <div className="font-display text-2xl group-hover:italic">GitHub ↗</div>
          </a>
          <a href="https://orcid.org/0009-0000-7055-6088" target="_blank" rel="noopener" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Research</div>
            <div className="font-display text-2xl group-hover:italic">ORCID ↗</div>
          </a>
          <a href="https://scholar.google.com/citations?user=ksO9HzMAAAAJ&hl=en" target="_blank" rel="noopener" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Scholar</div>
            <div className="font-display text-2xl group-hover:italic">Google Scholar ↗</div>
          </a>
          <a href="https://www.linkedin.com/in/mithil-mistry-394a38250" target="_blank" rel="noopener" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Network</div>
            <div className="font-display text-2xl group-hover:italic">LinkedIn ↗</div>
          </a>
          <a href="tel:+918238326605" className="group block">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Direct</div>
            <div className="font-display text-2xl group-hover:italic">+91 82383 26605</div>
          </a>
        </div>
      </div>
    </section>
  );
}
