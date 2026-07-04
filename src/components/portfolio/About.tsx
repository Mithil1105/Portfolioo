const STACK = [
  { label: "Languages",    items: ["TypeScript", "JavaScript", "Python", "C#", "Dart"] },
  { label: "Frontend",     items: ["React", "Tailwind CSS", "Framer Motion", "Three.js"] },
  { label: "Backend",      items: ["Node.js", "Supabase", "PostgreSQL", "MongoDB", "Firebase"] },
  { label: "ML / AI",      items: ["TensorFlow", "scikit-learn", "CNN · KNN", "LSTM · BiLSTM", "XGBoost", "OpenCV", "Gemini API"] },
  { label: "Infra",        items: ["Docker", "Coolify", "Nginx", "Vercel"] },
  { label: "Hardware",     items: ["Arduino", "Raspberry Pi", "Flutter", "Unity (C#)"] },
];

export function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 border-t border-foreground/20">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] mb-12">§02 — About</div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-16">
        {/* bio column */}
        <div className="col-span-12 md:col-span-5">
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] leading-[0.9] tracking-[-0.02em] mb-8">
            About <em className="italic" style={{ color: "var(--ink-soft)" }}>Mithil</em>.
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground max-w-md">
            <p>
              Born and raised in Ahmedabad, Gujarat. Graduated in Computer Science &amp; Engineering from{" "}
              <strong style={{ color: "var(--ink)" }}>CHARUSAT University</strong> (B.Tech, 2022–26),
              where most of the late nights happened.
            </p>
            <p>
              Outside the degree: built and shipped 22 projects across SaaS, games, machine learning
              and embedded systems — some with hundreds of users, some just for the problem.
              Co-founded Byteosaurus, a small product studio out of Ahmedabad.
            </p>
            <p>
              Also a peer-reviewed researcher: seven papers across Elsevier and Springer in ML,
              computer vision and applied AI.{" "}
              <a href="/research" className="underline hover:text-foreground transition-colors" style={{ color: "var(--acid)" }}>
                View research ↗
              </a>
            </p>
          </div>
        </div>

        {/* education block */}
        <div className="col-span-12 md:col-span-3 md:col-start-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-6">Education</div>
          <div className="border-l-2 border-foreground/20 pl-5 space-y-6">
            <div>
              <div className="font-display text-xl leading-tight">CHARUSAT University</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-1">B.Tech · Computer Science &amp; Engineering</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] mt-1" style={{ color: "var(--acid)" }}>2022 – 2026</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-1">CGPA · 7.88 / 10</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mt-1">Ahmedabad, Gujarat · India</div>
            </div>
          </div>
        </div>

        {/* tech stack */}
        <div className="col-span-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-6">Technology</div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 border-t border-foreground/20 pt-6">
            {STACK.map((group) => (
              <div key={group.label}>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">{group.label}</div>
                <ul className="space-y-1">
                  {group.items.map((item) => (
                    <li key={item} className="font-display text-[15px] leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
