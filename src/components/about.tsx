"use client";

import { Dispatch, SetStateAction, useState } from "react";
import { motion } from "motion/react";

import { About as IAbout, Timeline } from "../utils/interface";
import { OpacityTextReveal, SlideIn, Transition } from "./ui/Transitions";
import { formatDate } from "../utils";

interface AboutProps {
  about: IAbout;
  timeline: Timeline[];
}

const About = ({ about, timeline }: AboutProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const education = timeline
    .filter((line) => line.forEducation && line.enabled === true)
    .sort((a, b) => a.sequence - b.sequence);

  return (
    <section
      className="grid md:grid-cols-[1.8fr_1fr] gap-x-10 py-20 px-4 md:px-8 relative"
      id="about"
    >
      <div>
        <h3 className="md:text-5xl text-2xl font-bold overflow-hidden uppercase pb-8">
          <SlideIn>
            <OpacityTextReveal>{about.quote}</OpacityTextReveal>
          </SlideIn>
        </h3>
        <Transition
          viewport={{ once: true }}
          className="md:text-4xl tracking-tighter"
        >
          <OpacityTextReveal>{about.description}</OpacityTextReveal>
        </Transition>
        <div className="pt-10">
          <div className="py-10 overflow-hidden grid w-full">
            {education.map((edu, index) => (
              <Transition key={edu._id}>
                <TimelineCard
                  index={index}
                  activeIndex={activeIndex}
                  setActiveIndex={setActiveIndex}
                  timeline={edu}
                />
              </Transition>
            ))}
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="sticky top-6">
          <Transition>
            <img
              src={about.avatar.url}
              width={400}
              height={400}
              alt={about.name}
              className="rounded-xl max-md:aspect-square object-cover"
            />
          </Transition>
        </div>
      </div>
    </section>
  );
};

export default About;

interface TimelineCardProps {
  timeline: Timeline;
  activeIndex: number | null;
  setActiveIndex: Dispatch<SetStateAction<number | null>>;
  index: number;
}

const TimelineCard = ({
  timeline,
  activeIndex,
  setActiveIndex,
  index,
}: TimelineCardProps) => (
  <section id="about" className="border-b border-primary/20 py-4">
    <div
      className="flex items-center justify-between gap-4 cursor-pointer select-none"
      onClick={() => setActiveIndex(activeIndex === index ? null : index)}
    >
      <span>0{index + 1}</span>
      <span className="text-xl md:text-3xl font-bold flex-1">
        {timeline.jobTitle}
      </span>
      <div className="relative size-6 flex items-center justify-center">
        <span className="bg-primary w-4 md:w-6 h-0.5 absolute" />
        <motion.span
          initial={{ rotate: 90 }}
          animate={{
            rotate: activeIndex === index ? 0 : 90,
          }}
          className="absolute bg-primary w-4 md:w-6 h-0.5 rotate-90"
        />
      </div>
    </div>
    <motion.div
      initial={false}
      animate={{
        height: activeIndex === index ? "auto" : 0,
      }}
      transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
      className="overflow-hidden px-1"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm text-foreground/50 pt-2 pb-1">
        {timeline.duration ? (
          <span className="italic font-medium">{timeline.duration}</span>
        ) : (
          <span className="italic font-medium">
            {formatDate(timeline.startDate).month +
              ", " +
              formatDate(timeline.startDate).year}
            {" - "}
            {formatDate(timeline.endDate).month +
              ", " +
              formatDate(timeline.endDate).year}
          </span>
        )}
        {(timeline.company_name || timeline.jobLocation) && (
          <span className="text-foreground/30">•</span>
        )}
        {timeline.company_name && <span>{timeline.company_name}</span>}
        {timeline.jobLocation && <span>{timeline.jobLocation}</span>}
      </div>
      <p className="text-foreground/60 py-3 text-sm md:text-base leading-relaxed">
        {timeline.summary}
      </p>
      {timeline.bulletPoints && timeline.bulletPoints.filter(point => point.trim() !== "").length > 0 && (
        <ul className="list-disc list-inside pb-2">
          {timeline.bulletPoints
            .filter(point => point.trim() !== "")
            .map((point, index) => (
              <li key={index} className="text-foreground/80 max-md:text-sm">
                {point.trim()}
              </li>
            ))}
        </ul>
      )}
    </motion.div>
  </section>
);
