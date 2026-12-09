"use client";

import { BentoCard } from "../ui/Card";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Skills() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".bento-item", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%", // Trigger when top of section hits 70% of viewport
      },
      scale: 0.8,
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "back.out(1.5)",
    });
  }, { scope: container });

  return (
    <section id="skills" ref={container} className="py-12 md:py-24 bg-bg-light">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase mb-12 text-center">Tech Stack</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-auto xl:auto-rows-[minmax(160px,auto)]">

          {/* Main Skills (Bigger) */}
          <BentoCard className="bento-item" colSpan={2} rowSpan={2} colorClass="bg-primary-teal text-white">
            <h3 className="text-3xl font-black uppercase mb-4">Frontend Engineering</h3>
            <p className="font-mono text-sm md:text-base opacity-90 mb-4">Crafting pixel-perfect, highly responsive interfaces.</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'daisyUI', 'React Query', 'React Router', 'React Hook Form', 'Vite', 'React Native'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs neo-border bg-paper text-black font-bold font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="bento-item" colSpan={2} rowSpan={2} colorClass="bg-accent-mint text-black">
            <h3 className="text-3xl font-black uppercase mb-4">Backend & Cloud</h3>
            <p className="font-mono text-sm md:text-base opacity-90 mb-4">Building robust APIs and managing seamless deployments.</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'MongoDB', 'JWT', 'Firebase', 'Google Cloud', 'Cloudflare', 'Vercel', 'Netlify', 'Render'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs neo-border bg-paper text-black font-bold font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

          {/* Secondary Skills */}
          <BentoCard className="bento-item" colSpan={1} rowSpan={1} colorClass="bg-secondary-teal text-white justify-between">
            <h3 className="text-xl font-bold uppercase">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {['Java', 'Python'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs border-2 border-white font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="bento-item" colSpan={1} rowSpan={1} colorClass="bg-paper text-black justify-between">
            <h3 className="text-xl font-bold uppercase">Web Fundamentals</h3>
            <div className="flex flex-wrap gap-2">
              {['HTML5', 'CSS3'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs border-2 border-black font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="bento-item" colSpan={2} rowSpan={1} colorClass="bg-primary-dark text-white justify-between flex-col sm:flex-row sm:items-center gap-4">
            <div className="sm:w-1/3">
              <h3 className="text-xl font-bold uppercase">Data & Visuals</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:w-2/3">
              {['Pandas', 'NumPy', 'Chart.js'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs border-2 border-white font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

          {/* Design & Tooling */}
          <BentoCard className="bento-item" colSpan={2} rowSpan={1} colorClass="bg-bg-light text-black justify-between">
            <h3 className="text-xl font-bold uppercase mb-2">Design & 3D</h3>
            <div className="flex flex-wrap gap-2">
              {['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Blender'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs border-2 border-black bg-paper font-mono font-bold">{skill}</span>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="bento-item" colSpan={2} rowSpan={1} colorClass="bg-border-ink text-white flex-col sm:flex-row sm:items-center justify-between">
            <h3 className="text-xl font-bold uppercase">Version Control & NPM</h3>
            <div className="flex gap-2">
              {['Git', 'GitHub', 'npm'].map(skill => (
                <span key={skill} className="px-2 py-1 text-xs border-2 border-white font-mono">{skill}</span>
              ))}
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}
