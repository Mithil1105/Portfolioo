export function Footer() {
  return (
    <footer className="border-t border-foreground/20 px-6 md:px-10 py-8 grid grid-cols-12 gap-4 font-mono text-[11px] uppercase tracking-[0.22em]">
      <div className="col-span-6 md:col-span-3">© 26 Mithil Mistry</div>
      <div className="col-span-6 md:col-span-3 text-muted-foreground">Built by hand, after midnight.</div>
      <div className="col-span-6 md:col-span-3 text-muted-foreground">Ahmedabad · Gujarat · IN</div>
      <div className="col-span-6 md:col-span-3 text-right">
        <a href="#top">Return to top ↑</a>
      </div>
    </footer>
  );
}
