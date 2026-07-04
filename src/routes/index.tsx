import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { Manifesto } from "@/components/portfolio/Manifesto";
import { Work } from "@/components/portfolio/Work";
import { About } from "@/components/portfolio/About";
import { Press } from "@/components/portfolio/Press";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const MorphingObject = lazy(() =>
  import("@/components/MorphingObject").then((m) => ({ default: m.MorphingObject }))
);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Mithil Mistry — Engineer, Founder, Researcher" },
      {
        name: "description",
        content:
          "Hybrid practice across full-stack software, SaaS, machine learning, computer vision and IoT. Selected work, research and contact.",
      },
      { property: "og:title", content: "Mithil Mistry — Engineer, Founder, Researcher" },
      { property: "og:description", content: "Systems that ship. Vol. 01, 2022–26." },
    ],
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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
