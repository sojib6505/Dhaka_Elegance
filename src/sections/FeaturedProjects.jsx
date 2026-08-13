import { useRef } from "react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function FeaturedProjects() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-24 md:py-36 bg-parchment">
      <div className="container-edge flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
        <SectionHeading eyebrow="Portfolio" lines={["Spaces we've", "transformed."]} />
        <div className="hidden md:flex gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll projects left"
            className="w-11 h-11 rounded-full border border-ink/20 hover:bg-ink hover:text-parchment transition-colors flex items-center justify-center"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll projects right"
            className="w-11 h-11 rounded-full border border-ink/20 hover:bg-ink hover:text-parchment transition-colors flex items-center justify-center"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 md:gap-7 overflow-x-auto pb-4 px-6 md:px-12 lg:px-20 snap-x snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            className="snap-start w-[82vw] sm:w-[52vw] lg:w-[36vw] h-[62vw] sm:h-[38vw] lg:h-[26vw] min-h-[340px]"
          />
        ))}
        <div className="flex-shrink-0 w-1 md:w-4" />
      </div>
    </section>
  );
}
