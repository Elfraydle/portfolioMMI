"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { About } from "../utils/interface";
import { TextReveal } from "./ui/Typography";
import { ArrowUpRight } from "./ui/Icons";

interface HeroProps {
  about: About;
}

const Hero = ({ about }: HeroProps) => {
  return (
    <section className="h-dvh w-dvw overflow-hidden relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <span className="blob size-1/2 absolute top-20 left-0 blur-[100px]" />
      </motion.div>
      <div className="relative h-full w-full">
        <div className="flex items-center justify-center flex-col h-full pb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <img
              src={about.avatar.url}
              alt={about.name}
              className="rounded-full size-28 object-cover"
            />
          </motion.div>
          <div className="py-6 flex items-center flex-col">
            <h2 className="md:text-7xl text-4xl font-bold overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
              >
                Salut! Je suis {about.name}
              </motion.span>
            </h2>
            <h1 className="md:text-7xl text-3xl overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
              >
                {about.title}
              </motion.span>
            </h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="md:text-xl py-4 w-10/12 md:w-2/3 mx-auto flex flex-wrap justify-center gap-2"
          >
            {about.subTitle.split(" ").map((word, index) => (
              <span key={index}>{word}</span>
            ))}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            <Link
              href={"#contact"}
              className="px-5 py-3 mt-4 rounded-full border border-white/50 flex items-center gap-2 group"
            >
              <TextReveal>Discutons ensemble !</TextReveal>
              <ArrowUpRight />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
