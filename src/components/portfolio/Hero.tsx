export function Hero() {
  return (
    <header id="top" className="relative min-h-screen px-6 md:px-10 pt-28 pb-10 flex flex-col justify-between">
      <div className="flex items-start justify-between text-[11px] font-mono uppercase tracking-[0.22em]">
        <div className="space-y-1">
          <div>Vol. 01 / 2022 — 26</div>
          <div className="text-muted-foreground">Ahmedabad — Gujarat — India</div>
        </div>
        <div className="text-right space-y-1">
          <div>Currently</div>
          <div className="text-muted-foreground">Available for collaborations</div>
        </div>
      </div>

      <div className="mt-10">
        <h1 className="font-display leading-[0.82] tracking-[-0.03em] text-[clamp(3.5rem,14vw,16rem)]">
          <span className="block">Mithil <em className="italic" style={{ color: "var(--ink-soft)" }}>Mistry</em></span>
          <span className="block -mt-2 md:-mt-4">
            builds <span className="italic" style={{ color: "var(--ink-soft)" }}>systems</span>
          </span>
          <span className="block -mt-2 md:-mt-4">
            that <u className="decoration-[0.06em] underline-offset-[0.12em]">ship</u>.
          </span>
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-12 gap-6 text-sm">
        <p className="col-span-12 md:col-span-5 text-balance text-[15px] leading-relaxed">
          Full-stack engineer, founder and machine-learning researcher. Working between code and
          research on products that behave like infrastructure — quiet, dependable, hard to argue
          with — from the database schema to the last pixel.
        </p>
        <div className="col-span-12 md:col-span-3 md:col-start-9 flex items-end justify-end gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
          <a href="#work" className="border border-foreground px-4 py-3 hover:bg-foreground hover:text-background transition-colors">
            Enter the index ↘
          </a>
        </div>
      </div>
    </header>
  );
}
