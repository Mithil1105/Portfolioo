import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";

const CV_TITLE = "CV — Mithil Mistry";
const CV_DESCRIPTION =
  "Curriculum vitae of Mithil Mistry — full-stack engineer, founder and ML researcher.";

export const Route = createFileRoute("/cv")({
  component: CV,
  head: () =>
    buildPageHead({
      title: CV_TITLE,
      description: CV_DESCRIPTION,
      path: "/cv",
      jsonLd: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "CV", path: "/cv" },
      ]),
    }),
});

function CV() {
  return (
    <div className="grain relative bg-background text-foreground">
      <Nav />
      <main className="pt-28">
        <header className="px-6 md:px-10 pb-10 border-b border-foreground/20">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em]">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors text-base">↖</a>
            <div className="flex items-center gap-6">
              <span className="text-muted-foreground">CV · 2026</span>
              <a
                href="/mithil-mistry-cv.pdf"
                download="Mithil-Mistry-CV.pdf"
                className="border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors"
              >
                Download PDF ↓
              </a>
            </div>
          </div>
          <h1 className="mt-8 font-display text-[clamp(2rem,6vw,4rem)] leading-none tracking-[-0.02em]">
            Curriculum Vitae
          </h1>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Mithil Mistry · Full-stack engineer, founder &amp; ML researcher
          </p>
        </header>

        <section aria-label="CV document" className="px-6 md:px-10 py-8 flex flex-col items-center">
          <div className="w-full max-w-md md:max-w-xl aspect-[210/297] border border-foreground/20 bg-muted/30">
            <object
              data="/mithil-mistry-cv.pdf#toolbar=1&view=Fit"
              type="application/pdf"
              className="w-full h-full block"
              title="Mithil Mistry CV PDF"
            >
              <embed
                src="/mithil-mistry-cv.pdf#toolbar=1&view=Fit"
                type="application/pdf"
                className="w-full h-full block"
                title="Mithil Mistry CV PDF"
              />
            </object>
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground text-center">
            PDF not displaying?{" "}
            <a
              href="/mithil-mistry-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
              style={{ color: "var(--acid)" }}
            >
              Open directly ↗
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
