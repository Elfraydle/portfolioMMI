"use client";

import Link from "next/link";
import { Dispatch, SetStateAction, useEffect } from "react";
import { motion } from "motion/react";

import { Project } from "../utils/interface";
import { ExternalLink, Github, XMark, ArrowUpRight } from "./ui/Icons";

interface DialogProps {
  selectedProject: Project;
  setSelectedProject: Dispatch<SetStateAction<Project | null>>;
}

const ProjectDialog = ({
  selectedProject,
  setSelectedProject,
}: DialogProps) => {
  // Use a different image in the modal if modalImageUrl is provided
  const displayImageUrl = selectedProject.modalImageUrl || selectedProject.image.url;

  // Lock background scroll when the dialog is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#070708] text-white w-screen h-screen overflow-y-auto flex flex-col scroll-smooth"
    >
      {/* Premium Sticky Translucent Header */}
      <header className="sticky top-0 z-50 bg-[#070708]/80 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-5 flex items-center justify-between">
        <button
          onClick={() => setSelectedProject(null)}
          className="group flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Retour aux projets</span>
        </button>
        
        <div className="hidden md:block">
          <span className="text-xs font-mono tracking-widest text-primary uppercase">Détails du projet</span>
        </div>

        <button
          onClick={() => setSelectedProject(null)}
          className="bg-white/5 hover:bg-white/10 text-white size-10 rounded-full border border-white/10 grid place-items-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Fermer"
        >
          <XMark />
        </button>
      </header>

      {/* Hero Banner Section */}
      <div className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden bg-black/40">
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-black/50 z-10" />
        <img
          src={displayImageUrl}
          alt={selectedProject.title}
          className="w-full h-full object-cover object-center scale-105"
        />
        
        {/* Title container anchored at the bottom of the hero */}
        <div className="absolute bottom-0 left-0 w-full z-20 px-6 md:px-12 py-10 max-w-7xl mx-auto right-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-xs md:text-sm font-mono uppercase tracking-[0.4em] text-primary mb-3 block">
              Étude de cas
            </span>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-2">
              {selectedProject.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Extensive details (2/3) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Clean, Full-Width Project Cover Image Card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/5">
              <img
                src={displayImageUrl}
                alt={`Couverture de ${selectedProject.title}`}
                className="w-full h-auto object-cover object-center max-h-[480px]"
              />
            </div>

            {/* Description Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-l-2 border-primary pl-4 tracking-tight">
                Contexte
              </h2>
              <p className="text-lg text-white/70 leading-relaxed font-medium">
                {selectedProject.description}
              </p>
              {selectedProject.mission && (
                <p className="text-white/60 leading-relaxed">
                  {selectedProject.mission}
                </p>
              )}
            </section>

            {/* Structured details section for fluid customization */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-l-2 border-primary pl-4 tracking-tight">
                Démarche et réalisations
              </h2>
              <p className="text-white/60 leading-relaxed">
                {selectedProject.demarche || "Ce projet a été conçu pour répondre à des exigences techniques élevées en termes de performance, d'accessibilité et de design responsive. L'objectif principal était de proposer une expérience utilisateur hautement interactive et sans friction, tout en garantissant des temps de chargement ultra-rapides et une maintenabilité optimale du code."}
              </p>
              {!selectedProject.demarche && (
                <p className="text-white/60 leading-relaxed">
                  {"La complexité résidait dans l'orchestration des données, la mise en œuvre de transitions animées harmonieuses et l'intégration d'un responsive design impeccable pour un rendu parfait sur mobile comme sur grand écran."}
                </p>
              )}
            </section>

            {/* Bilan et analyse critique */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-l-2 border-primary pl-4 tracking-tight">
                Bilan et analyse critique
              </h2>
              <p className="text-white/60 leading-relaxed">
                {selectedProject.bilan || "Ce projet a été un excellent vecteur d'apprentissage, me permettant de confronter la théorie des architectures logicielles modernes aux contraintes réelles de production. L'analyse des résultats montre une amélioration significative des indicateurs clés de performance et un excellent retour utilisateur sur l'utilisabilité de l'interface."}
              </p>
              <p className="text-white/60 leading-relaxed">
                {selectedProject.analyseCritique || "Avec le recul, certains choix technologiques ou méthodologiques pourraient être affinés, notamment au niveau de l'automatisation des tests ou de la granularité de certains composants pour accroître encore plus la réutilisabilité à grande échelle."}
              </p>
            </section>

            {/* Extra Images Section */}
            {selectedProject.extraImages && selectedProject.extraImages.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold border-l-2 border-primary pl-4 tracking-tight">
                  Galerie du projet
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {selectedProject.extraImages.map((imgUrl, index) => (
                    <div key={index} className="relative rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-white/5 hover:scale-[1.01] transition-transform duration-300">
                      <img
                        src={imgUrl}
                        alt={`Galerie ${index + 1} - ${selectedProject.title}`}
                        className="w-full h-auto object-cover object-center max-h-[350px]"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Deliverables/Features */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold border-l-2 border-primary pl-4 tracking-tight">
                Validation des AC
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedProject.validationACList ? (
                  selectedProject.validationACList.map((acItem, index) => (
                    <li key={index} className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="text-primary font-bold text-lg">✦ {acItem.ac}</span>
                      <p className="text-sm text-white/50">{acItem.desc}</p>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="text-primary font-bold text-lg">✦ Expérience Fluide</span>
                      <p className="text-sm text-white/50">{"Mise au point de micro-animations délicates pour guider l'attention de l'utilisateur."}</p>
                    </li>
                    <li className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="text-primary font-bold text-lg">✦ Performances accrues</span>
                      <p className="text-sm text-white/50">Optimisation des fichiers statiques et rendu optimisé côté client.</p>
                    </li>
                    <li className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="text-primary font-bold text-lg">✦ Pixel-Perfect</span>
                      <p className="text-sm text-white/50">{"Intégration rigoureuse et adaptabilité totale pour toutes les tailles d'écrans."}</p>
                    </li>
                    <li className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="text-primary font-bold text-lg">✦ Architecture Propre</span>
                      <p className="text-sm text-white/50">Code modulaire structuré par composants réutilisables.</p>
                    </li>
                  </>
                )}
              </ul>
            </section>

          </div>

          {/* Right Column: Sidebar (1/3) */}
          <aside className="space-y-10 lg:sticky lg:top-32 bg-white/5 border border-white/5 rounded-3xl p-8">
            
            {/* Tech Stack section */}
            <div className="space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-widest text-primary">
                Compétences
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {selectedProject.techStack.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-[#070708] border border-white/10 rounded-full text-xs font-semibold text-white/80 hover:border-primary/50 transition-colors"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </div>
      
      {/* Bottom Footer Back button */}
      <footer className="py-12 border-t border-white/5 flex flex-col items-center justify-center gap-4 bg-black/20">
        <span className="text-sm text-white/40 font-medium">Fin de la présentation</span>
        <button
          onClick={() => setSelectedProject(null)}
          className="px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-white/90 active:scale-95 transition-all text-sm cursor-pointer shadow-lg"
        >
          Retourner aux projets
        </button>
      </footer>
    </motion.div>
  );
};

export default ProjectDialog;
