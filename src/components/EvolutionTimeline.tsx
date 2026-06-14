"use client";

import { useEffect, useState, useRef } from "react";
import { SectionHeading } from "@/components/ui/Typography";
import { SlideIn } from "@/components/ui/Transitions";
import { cn } from "@/utils/cn";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";

const STAGES = [
  {
    id: "B1",
    title: "BUT1 : Découverte & Fondations Web",
    description: "Acquisition des fondamentaux du développement front-end et du design d'interface. Premières expériences d'intégration web à partir de maquettes interactives et découverte des systèmes de gestion de contenu (CMS).",
    technologies: ["HTML5", "CSS3", "JavaScript", "Figma", "WordPress"],
    approach: "Conception UI/UX sur Figma et intégration web sémantique et responsive.",
    outcome: "Maîtrise du balisage web et capacité à traduire un design en une interface interactive fonctionnelle.",
    metrics: [
      { subject: 'COMPRENDRE', A: 50, fullMark: 100 },
      { subject: 'CONCEVOIR', A: 40, fullMark: 100 },
      { subject: 'ENTREPRENDRE', A: 30, fullMark: 100 },
      { subject: 'EXPRIMER', A: 50, fullMark: 100 },
      { subject: 'DÉVELOPPER', A: 45, fullMark: 100 },
    ]
  },
  {
    id: "B2",
    title: "BUT2 : Spécialisation Dev & Full-Stack",
    description: "Transition vers des architectures logicielles plus complexes. Développement d'applications dynamiques sur-mesure, intégration d'API et optimisation des performances (SEO), avec une attention particulière portée à l'expérience utilisateur (UX).",
    technologies: ["Laravel", "React", "Tailwind CSS", "Python", "UI/UX"],
    approach: "Développement back-end structuré, intégration front-end avancée et optimisation technique globale.",
    outcome: "Autonomie sur la stack complète, de la modélisation de bases de données au déploiement des interfaces.",
    metrics: [
      { subject: 'COMPRENDRE', A: 70, fullMark: 100 },
      { subject: 'CONCEVOIR', A: 60, fullMark: 100 },
      { subject: 'ENTREPRENDRE', A: 50, fullMark: 100 },
      { subject: 'EXPRIMER', A: 70, fullMark: 100 },
      { subject: 'DÉVELOPPER', A: 75, fullMark: 100 },
    ]
  },
  {
    id: "B3",
    title: "BUT3 : Écosystèmes Avancés & Production",
    description: "Création de solutions numériques ambitieuses allant des applications mobiles natives aux expériences interactives en réalité virtuelle. Pilotage complet de produits techniques, de la conception architecturale à la mise sur le marché.",
    technologies: ["React Native", "Next.js", "Unity", "Architecture", "Déploiement"],
    approach: "Développement natif, création d'architectures scalables et gestion autonome du cycle de vie logiciel.",
    outcome: "Expertise en ingénierie web/mobile et capacité à diriger techniquement des projets complexes.",
    metrics: [
      { subject: 'COMPRENDRE', A: 90, fullMark: 100 },
      { subject: 'CONCEVOIR', A: 85, fullMark: 100 },
      { subject: 'ENTREPRENDRE', A: 80, fullMark: 100 },
      { subject: 'EXPRIMER', A: 85, fullMark: 100 },
      { subject: 'DÉVELOPPER', A: 95, fullMark: 100 },
    ]
  },
];

export default function EvolutionTimeline() {
  const [activeStage, setActiveStage] = useState("B1");
  const stageRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Trigger active state slightly above the center
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stage = entry.target.getAttribute("data-stage");
          if (stage) setActiveStage(stage);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    stageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (stageId: string) => {
    const el = document.getElementById(`stage-${stageId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeData = STAGES.find((s) => s.id === activeStage)?.metrics || STAGES[0].metrics;

  return (
    <section className="relative min-h-screen py-20 px-4 md:px-8 lg:px-12 w-full" id="evolution">
      <span className="blob absolute top-[10%] right-0 w-1/3 h-1/2 blur-[120px] opacity-40 -z-10" />
      
      <SectionHeading className="mb-10 text-center lg:text-left">
        <SlideIn>Mon Évolution</SlideIn>
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-12 md:gap-20 items-start">
        {/* Left Column - Sticky */}
        <div className="hidden lg:flex flex-col justify-between sticky top-32 h-[60vh] py-10">
          <div className="flex-1 w-full flex flex-col items-center justify-center relative">
             <div className="w-full h-[320px] absolute pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.15)_0%,transparent_60%)] blur-2xl" />
             </div>
             <div className="w-full h-full min-h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="65%" data={activeData}>
                   <PolarGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
                   <PolarAngleAxis 
                     dataKey="subject" 
                     tick={{ fill: "hsl(var(--foreground) / 0.6)", fontSize: 11, fontWeight: 600, fontFamily: "monospace" }} 
                   />
                   <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                   <Radar 
                     name="Compétences" 
                     dataKey="A" 
                     stroke="hsl(var(--primary))" 
                     strokeWidth={2}
                     fill="hsl(var(--primary))" 
                     fillOpacity={0.35} 
                     isAnimationActive={true}
                     animationDuration={800}
                     animationEasing="ease-in-out"
                   />
                 </RadarChart>
               </ResponsiveContainer>
             </div>
          </div>
          
          <div className="flex gap-3 w-full max-w-[380px] mx-auto mt-auto">
            {STAGES.map((stage) => (
              <button
                key={stage.id}
                onClick={() => handleScrollTo(stage.id)}
                className={cn(
                  "flex-1 py-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer",
                  activeStage === stage.id
                    ? "bg-primary text-background scale-105 shadow-[0_0_20px_hsl(var(--primary)/0.25)] border-primary"
                    : "bg-white/5 text-foreground/40 border-white/5 hover:text-foreground hover:border-white/10"
                )}
              >
                {stage.id}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Scrolling Timeline */}
        <div className="relative">
          <div className="absolute left-6 md:left-8 top-8 bottom-8 w-px bg-gradient-to-b from-primary/50 via-primary/10 to-transparent max-lg:hidden" />
          
          <div className="space-y-32">
            {STAGES.map((stage, index) => {
              const isActive = activeStage === stage.id;
              
              return (
                <div
                  key={stage.id}
                  id={`stage-${stage.id}`}
                  data-stage={stage.id}
                  ref={(el) => {
                    stageRefs.current[index] = el;
                  }}
                  className={cn(
                    "relative pl-4 lg:pl-28 transition-all duration-700",
                    isActive ? "opacity-100 scale-100 blur-0" : "opacity-30 scale-[0.98] blur-[1px]"
                  )}
                >
                  <div className={cn(
                    "hidden lg:flex absolute left-0 top-2 w-16 h-16 rounded-2xl border items-center justify-center transition-all duration-500",
                    isActive 
                      ? "border-primary bg-background text-primary scale-110 shadow-[0_0_15px_rgba(var(--primary),0.4)]" 
                      : "bg-background border-border text-foreground/20"
                  )}>
                    <span className="font-black text-xl italic">{stage.id}</span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <span className="text-primary font-mono text-[10px] uppercase tracking-[0.4em] block mb-2">
                        {stage.title}
                      </span>
                      <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed font-medium tracking-tight border-l-2 border-primary/20 pl-6">
                        {stage.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 py-4">
                      {stage.technologies.map((tech) => (
                        <div key={tech} className="group relative">
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-primary text-background text-[9px] font-black uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-md">
                            {tech}
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                          </div>
                          <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center p-2 group-hover:bg-white/10 group-hover:border-primary/30 transition-all duration-300">
                            <span className="text-xs font-mono font-bold text-foreground/40 group-hover:text-primary transition-colors">
                              {tech.slice(0, 3)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                      <div className="space-y-3">
                        <span className="font-mono text-[10px] text-primary/40 uppercase tracking-[0.3em]">APPROCHE :</span>
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          {stage.approach}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <span className="font-mono text-[10px] text-primary/40 uppercase tracking-[0.3em]">BILAN :</span>
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          {stage.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Floating Dock */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[320px] z-50 lg:hidden">
        <div className="bg-background/90 backdrop-blur-xl border border-border rounded-2xl p-1.5 flex gap-1 shadow-2xl relative">
          <div
            className="absolute h-[calc(100%-12px)] bg-primary rounded-xl z-0 transition-all duration-300 ease-in-out"
            style={{
              width: "calc(33.33% - 4px)",
              left: activeStage === "B1" ? "4px" : activeStage === "B2" ? "33.33%" : "calc(66.66% - 4px)",
            }}
          />
          {STAGES.map((stage) => (
            <button
              key={`mobile-${stage.id}`}
              onClick={() => handleScrollTo(stage.id)}
              className={cn(
                "relative z-10 flex-1 py-3 rounded-xl text-[10px] font-black tracking-[0.2em] transition-colors duration-300",
                activeStage === stage.id ? "text-background" : "text-foreground/50 hover:text-foreground"
              )}
            >
              {stage.id}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
