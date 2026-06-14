"use client";

import { motion } from "motion/react";
import { Dispatch, SetStateAction } from "react";

import { cn } from "../utils/cn";
import { Transition } from "./ui/Transitions";
import { TextReveal } from "./ui/Typography";

interface FilterProps {
  competencyFilter: string;
  setCompetencyFilter: Dispatch<SetStateAction<string>>;
  yearFilter: string;
  setYearFilter: Dispatch<SetStateAction<string>>;
}

const Filters = ({
  competencyFilter,
  setCompetencyFilter,
  yearFilter,
  setYearFilter,
}: FilterProps) => {
  const filters = ["Comprendre", "Concevoir", "Entreprendre", "Exprimer", "Développer"];
  const butFilters = ["BUT1", "BUT2", "BUT3"];

  return (
    <div className="flex flex-col items-center gap-6 py-8 justify-center">
      {/* Première ligne : Catégories de compétences */}
      <div className="flex flex-col items-center gap-2 w-full animate-fade-in">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-semibold mb-1">
          Compétences MMI
        </span>
        <div className="flex items-center gap-3 justify-center flex-wrap">
          <Transition viewport={{ once: true }}>
            <button
              className={cn(
                "border border-white/10 px-5 py-2 rounded-full relative transition-colors duration-300 text-sm",
                competencyFilter === "all" ? "text-black border-transparent font-medium" : "text-white/60 hover:text-white"
              )}
              onClick={() => setCompetencyFilter("all")}
            >
              {competencyFilter === "all" && (
                <motion.span
                  transition={{ type: "spring", bounce: 0.25 }}
                  exit={{ type: "spring" }}
                  layoutId="active-competency-filter"
                  className="absolute top-0 left-0 w-full h-full bg-primary -z-10 rounded-full"
                />
              )}
              <TextReveal>Tous</TextReveal>
            </button>
          </Transition>
          {filters.map((filter, index) => (
            <Transition
              key={filter}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.05 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setCompetencyFilter(filter)}
                className={cn(
                  "relative border border-white/10 px-5 py-2 rounded-full transition-colors duration-300 text-sm",
                  competencyFilter === filter ? "text-black border-transparent font-medium" : "text-white/60 hover:text-white"
                )}
              >
                {competencyFilter === filter && (
                  <motion.span
                    transition={{ type: "spring", bounce: 0.25 }}
                    exit={{ type: "spring" }}
                    layoutId="active-competency-filter"
                    className="absolute top-0 left-0 w-full h-full bg-primary -z-10 rounded-full"
                  />
                )}
                <TextReveal>{filter}</TextReveal>
              </button>
            </Transition>
          ))}
        </div>
      </div>

      {/* Deuxième ligne : Niveaux d'études (Années BUT) */}
      <div className="flex flex-col items-center gap-2 w-full mt-2 animate-fade-in">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-semibold mb-1">
          {"Niveaux d'études"}
        </span>
        <div className="flex items-center gap-3 justify-center flex-wrap">
          <Transition viewport={{ once: true }}>
            <button
              className={cn(
                "border border-white/10 px-6 py-2 rounded-full relative transition-colors duration-300 text-sm",
                yearFilter === "all" ? "text-black border-transparent font-medium" : "text-white/60 hover:text-white"
              )}
              onClick={() => setYearFilter("all")}
            >
              {yearFilter === "all" && (
                <motion.span
                  transition={{ type: "spring", bounce: 0.25 }}
                  exit={{ type: "spring" }}
                  layoutId="active-year-filter"
                  className="absolute top-0 left-0 w-full h-full bg-primary -z-10 rounded-full"
                />
              )}
              <TextReveal>Tous</TextReveal>
            </button>
          </Transition>
          {butFilters.map((butFilter, index) => (
            <Transition
              key={butFilter}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setYearFilter(butFilter)}
                className={cn(
                  "relative border border-white/10 px-6 py-2 rounded-full font-medium transition-colors duration-300 text-sm",
                  yearFilter === butFilter ? "text-black border-transparent font-semibold" : "text-white/60 hover:text-white"
                )}
              >
                {yearFilter === butFilter && (
                  <motion.span
                    transition={{ type: "spring", bounce: 0.25 }}
                    exit={{ type: "spring" }}
                    layoutId="active-year-filter"
                    className="absolute top-0 left-0 w-full h-full bg-primary -z-10 rounded-full"
                  />
                )}
                <TextReveal>{butFilter}</TextReveal>
              </button>
            </Transition>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filters;
