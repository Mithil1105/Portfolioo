import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { buildPageHead } from "@/lib/seo";
import { homePageSchemas } from "@/lib/schema";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { Manifesto } from "@/components/portfolio/Manifesto";
import { Work } from "@/components/portfolio/Work";
import { About } from "@/components/portfolio/About";
import { Press } from "@/components/portfolio/Press";
import { Faq } from "@/components/portfolio/Faq";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const MorphingObject = lazy(() =>
  import("@/components/MorphingObject").then((m) => ({ default: m.MorphingObject }))
);

const HOME_TITLE = "Mithil Mistry — Engineer, Founder, Researcher";
const HOME_DESCRIPTION =
  "Hybrid practice across full-stack software, SaaS, machine learning, computer vision and IoT. Selected work, research and contact.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () =>
    buildPageHead({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: "/",
      jsonLd: homePageSchemas(),
    }),
});

function Index() {
  return (
    <div className="grain relative bg-background text-foreground">
      <Suspense fallback={null}>
        <MorphingObject />
      </Suspense>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Work />
        <About />
        <Press />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
