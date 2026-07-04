export function Footer() {
  return (
    <footer className="border-t border-foreground/20 px-6 md:px-10 py-8 font-mono text-[11px] uppercase tracking-[0.22em]">
      <div className="grid grid-cols-12 gap-4 mb-6">
        <div className="col-span-6 md:col-span-3">© 26 Mithil Mistry</div>
        <div className="col-span-6 md:col-span-3 text-muted-foreground">Built by hand, after midnight.</div>
        <div className="col-span-6 md:col-span-3 text-muted-foreground">Ahmedabad · Gujarat · IN</div>
        <div className="col-span-6 md:col-span-3 text-right">
          <a href="#top">Return to top ↑</a>
        </div>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
        <a href="/projects" className="hover:text-foreground transition-colors">Projects</a>
        <a href="/research" className="hover:text-foreground transition-colors">Research</a>
        <a href="/cv" className="hover:text-foreground transition-colors">CV</a>
        <a href="/#contact" className="hover:text-foreground transition-colors">Contact</a>
      </nav>
    </footer>
  );
}
