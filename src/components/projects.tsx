"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { SectionHeading, TextReveal } from "./ui/Typography";
import { Project } from "../utils/interface";
import ProjectDialog from "./ProjectDialog";
import { ArrowUpRight } from "./ui/Icons";
import Filters from "./filters";
import { useVariants } from "../utils/hooks";
import { SlideIn, Transition } from "./ui/Transitions";

interface ProjectsProps {
  projects: Project[];
}

function Projects({ projects }: ProjectsProps) {
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [competencyFilter, setCompetencyFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [showMore, setShowMore] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const numProjectToShow = 6;

  useEffect(() => {
    const filtered = projects.filter((project) => {
      const matchesCompetency =
        competencyFilter === "all" ||
        project.techStack.some(
          (tech) => tech.toLowerCase().trim() === competencyFilter.toLowerCase().trim()
        );

      const matchesYear =
        yearFilter === "all" ||
        project.techStack.some(
          (tech) => tech.toLowerCase().trim() === yearFilter.toLowerCase().trim()
        );

      return matchesCompetency && matchesYear;
    });
    setFilteredProjects(filtered);
  }, [competencyFilter, yearFilter, projects]);

  return (
    <section className="md:p-8 p-4 mt-10 relative" id="projects">
      <SectionHeading className="text-center">
        <SlideIn className="text-white/40">Travaux</SlideIn>
        <br />
        <SlideIn>selectionnés</SlideIn>
      </SectionHeading>
      <Filters
        competencyFilter={competencyFilter}
        setCompetencyFilter={setCompetencyFilter}
        yearFilter={yearFilter}
        setYearFilter={setYearFilter}
      />

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 text-white/40 border border-white/5 bg-white/5 rounded-3xl backdrop-blur-md">
          <p className="text-lg">Aucun projet ne correspond à cette combinaison de filtres.</p>
        </div>
      ) : (
        <motion.div className="grid md:grid-cols-3 grid-cols-2 md:gap-6 gap-3 relative">
          {filteredProjects
            .slice(0, showMore ? filteredProjects.length : numProjectToShow)
            .map((project, index) => (
              <Transition
                transition={{ delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                key={project._id}
                onClick={() => {
                  setSelectedProject(project);
                }}
              >
                <Card {...project} />
              </Transition>
            ))}
          <AnimatePresence>
            {selectedProject && (
              <ProjectDialog
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <div className="grid place-items-center py-8">
        {filteredProjects.length > numProjectToShow && (
          <button
            className="flex items-center justify-center gap-4 py-3 px-6 rounded-full border mt-6 group relative overflow-hidden"
            onClick={() => setShowMore(!showMore)}
          >
            <TextReveal>{showMore ? "Voir moins" : "Voir plus"}</TextReveal>
          </button>
        )}
      </div>
    </section>
  );
}

export default Projects;

const Card = ({ title, image }: Project) => {
  const [hover, setHover] = useState(false);
  const { setVariant } = useVariants();

  const mouseEnter = () => {
    setHover(true);
    setVariant("PROJECT");
  };
  const mouseLeave = () => {
    setHover(false);
    setVariant("DEFAULT");
  };

  return (
    <motion.div
      layout
      className="relative rounded-xl md:rounded-3xl overflow-hidden aspect-[4/3] bg-secondary/30 md:px-4"
      onMouseEnter={mouseEnter}
      onMouseLeave={mouseLeave}
    >
      <div className="absolute top-2 right-2 w-full h-full flex justify-end md:hidden">
        <div className="bg-white size-8 rounded-full text-black grid place-items-center">
          <ArrowUpRight />
        </div>
      </div>
      <div className="md:py-8 relative">
        <motion.div
          animate={{ y: hover ? -10 : 0 }}
          className="flex justify-between items-center max-md:hidden"
        >
          <p className="text-sm md:text-xl font-semibold max-md:opacity-0">
            {title}
          </p>
          <button className="flex gap-2 items-center justify-center max-md:px-4">
            <TextReveal className="max-md:text-sm">Voir</TextReveal>
            <span className="bg-black text-white/80 rounded-full p-1">
              <ArrowUpRight />
            </span>
          </button>
        </motion.div>
      </div>
      <img
        src={image.url}
        width={500}
        height={500}
        alt={title}
        className="object-cover h-full w-full object-top rounded-xl md:rounded-t-3xl"
      />
    </motion.div>
  );
};
