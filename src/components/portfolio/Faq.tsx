import { FAQ_ITEMS } from "@/lib/faq-data";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="px-6 md:px-10 py-24 border-t border-foreground/20">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] mb-12">§06 — FAQ</div>
      <h2
        id="faq-heading"
        className="font-display text-[clamp(2rem,5vw,3.8rem)] leading-[0.9] tracking-[-0.02em] mb-12"
      >
        Common <em className="italic" style={{ color: "var(--ink-soft)" }}>questions</em>.
      </h2>
      <dl className="divide-y divide-foreground/20 border-y border-foreground/20 max-w-3xl">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="py-8">
            <dt className="font-display text-xl md:text-2xl leading-snug">{item.question}</dt>
            <dd className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
