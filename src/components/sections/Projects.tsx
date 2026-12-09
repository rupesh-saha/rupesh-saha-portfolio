"use client";

import { ClientProjects } from "./ClientProjects";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Projects() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");
    cards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
        y: 150,
        opacity: 0,
        rotate: gsap.utils.random(-2, 2),
        duration: 0.8,
        ease: "power4.out",
      });
    });
  }, { scope: container });

  // Fallback palette if the project color doesn't match
  const palette = ['bg-primary-dark', 'bg-accent-mint', 'bg-secondary-teal', 'bg-bg-light'];
  
  const buttonHoverClasses = [
    'group-hover:bg-accent-mint group-hover:text-border-ink hover:bg-accent-mint hover:text-border-ink', 
    'group-hover:bg-primary-dark group-hover:text-white hover:bg-primary-dark hover:text-white',     
    'group-hover:bg-[#ffb703] group-hover:text-border-ink hover:bg-[#ffb703] hover:text-border-ink',   
    'group-hover:bg-primary-teal group-hover:text-white hover:bg-primary-teal hover:text-white'      
  ];

  return (
    <section id="projects" ref={container} className="py-12 md:py-16 xl:py-32 bg-paper neo-border-y border-y-4 border-border-ink overflow-clip">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="mb-7 text-[clamp(1.5rem,8vw,3.25rem)] font-black uppercase leading-tight md:mb-12 xl:mb-20 md:text-center md:text-[8vw] md:leading-none">
          Selected{" "}
          <span className="text-primary-teal [text-shadow:1px_1px_0_black] md:block md:[text-shadow:4px_4px_0_black]">Works</span>
        </h2>

        <ClientProjects />

        <div className="flex flex-col gap-12 md:gap-12 xl:gap-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const bgColor = palette[index % palette.length];
            const hoverClass = buttonHoverClasses[index % buttonHoverClasses.length];
            const textColor = bgColor === 'bg-bg-light' || bgColor === 'bg-accent-mint' ? 'text-black' : 'text-white';

            return (
              <div key={project.id} className="project-card relative group">
                
                {/* Massive Number Watermark */}
                <div className="absolute top-0 right-0 -translate-y-1/3 md:-translate-y-1/2 translate-x-1/4 text-[200px] md:text-[300px] font-black text-border-ink opacity-5 select-none pointer-events-none z-0 leading-none">
                  0{index + 1}
                </div>

                <Card className={`relative z-10 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} p-0 overflow-hidden ${bgColor} ${textColor} hover:-translate-y-2 transition-transform duration-500`}>
                  
                  {/* Image Block */}
                  <div className="w-full md:w-1/2 aspect-[16/10] md:aspect-auto md:h-auto md:min-h-80 xl:min-h-[500px] bg-border-ink relative overflow-hidden neo-border-b md:neo-border-b-0 md:border-r-[3px] border-border-ink">
                     {project.image ? (
                       <Image fill sizes="(min-width: 1500px) 660px, (min-width: 768px) 45vw, 90vw"  src={project.image} alt={project.name} className="object-cover w-full h-full group-hover:scale-105 group-hover:rotate-1 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                     ) : (
                       <div className="w-full h-full flex items-center justify-center opacity-20 transform -rotate-12">
                         <span className="font-black text-6xl uppercase">Preview</span>
                       </div>
                     )}
                     
                     {/* Overlay tags */}
                     <div className="absolute top-4 left-4 hidden md:flex gap-2 flex-wrap">
                       <span className="font-mono text-sm neo-border px-3 py-1 bg-[#ffb703] text-border-ink font-bold shadow-[2px_2px_0_rgba(0,0,0,1)]">
                         {project.focus}
                       </span>
                       {project.techStack.slice(0, 1).map(tech => (
                         <span key={tech} className="font-mono text-sm neo-border px-3 py-1 bg-paper text-border-ink font-bold shadow-[2px_2px_0_rgba(0,0,0,1)]">
                           {tech}
                         </span>
                       ))}
                     </div>
                  </div>
                  
                  {/* Content Block */}
                  <div className="w-full md:w-1/2 p-4 sm:p-8 md:p-5 lg:p-8 xl:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl sm:text-4xl md:text-4xl xl:text-6xl font-black uppercase mb-6 leading-none break-words" style={{ textShadow: textColor === 'text-white' ? '3px 3px 0px rgba(0,0,0,1)' : 'none' }}>
                      {project.name}
                    </h3>
                    
                    <p className={`font-body text-base md:text-base xl:text-xl mb-5 xl:mb-10 whitespace-pre-line ${textColor === 'text-white' ? 'opacity-90' : 'opacity-80'}`}>
                      {project.description}
                    </p>
                    
                    <div className="mt-auto">
                      <Link href={`/projects/${project.slug}`} className="inline-block w-full sm:w-auto">
                        <Button variant="outline" className={`w-full sm:w-auto text-sm sm:text-base xl:text-xl py-3 xl:py-6 px-3 sm:px-8 flex items-center justify-center gap-3 bg-paper text-border-ink ${hoverClass} transition-colors`}>
                          EXPLORE PROJECT
                          <ArrowUpRight size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
