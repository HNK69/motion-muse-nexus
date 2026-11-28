import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { useCallback, useState } from "react";

import { CustomCursor } from "@/components/layout/CustomCursor";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { Grain } from "@/components/layout/Grain";
import { Preloader } from "@/components/layout/Preloader";
import { ShowreelLightbox } from "@/components/media/ShowreelLightbox";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { PublishedWork } from "@/components/sections/PublishedWork";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Tools } from "@/components/sections/Tools";
import { Work } from "@/components/sections/Work";
import { type Project } from "@/data/site";

const TITLE = "H N Krupaal — Cinematic Video Editor & AI Creative";
const DESCRIPTION =
  "Cinematic video editor and AI creative. Travel films, commercials, event films, motion graphics and color grading — crafting visuals that people remember.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [, setIntroDone] = useState(false);
  const onIntroDone = useCallback(() => setIntroDone(true), []);


  return (
    <MotionConfig reducedMotion="user">
      <Preloader onDone={onIntroDone} />
      <Grain />
      <CustomCursor />
      <FloatingNav />

      <main>
        <Hero />
        <About />
        <PublishedWork />
        <Work onSelect={setSelectedProject} />
        <Stats />
        <Experience />
        <Services />
        <Tools />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {selectedProject && (
        <ShowreelLightbox
          open={Boolean(selectedProject)}
          onOpenChange={(open) => !open && setSelectedProject(null)}
          title={selectedProject.title}
          src={selectedProject.video}
          poster={selectedProject.poster}
          aspect={selectedProject.aspect}
          category={selectedProject.category}
          year={selectedProject.year}
          description={selectedProject.description}
        />
      )}
    </MotionConfig>
  );
}
