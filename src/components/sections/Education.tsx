"use client";

import { Card } from "../ui/Card";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Education() {
  const container = useRef<HTMLDivElement>(null);

  const educations = [
    {
      id: 1,
      degree: "B.Sc. (Engineering), Computer Science & Engineering",
      institution: "BRAC University",
      period: "Apr 2025 - Present",
      description: "Focusing on Full-Stack Web Development in Year 1. Planning to dive into Python, DSA, and AI/ML from Year 2. Actively building real-world projects and preparing for hackathons.",
      award: null,
    },
    {
      id: 2,
      degree: "International A' Levels (Physics, Chemistry, Mathematics)",
      institution: "Mount Royal Academy",
      period: "2022 - 2024",
      description: "Grade: A in all subjects. Achieved exceptional academic performance in Pearson Edexcel International A-Level examinations.",
      award: "Pearson Edexcel High Achievers Award 2024",
    },
    {
      id: 3,
      degree: "International GCSE (Science & Business)",
      institution: "Mount Royal Academy",
      period: "2021",
      description: "Grade: Nine Grade 9s (A*). Subjects included Mathematics A & B, Further Pure Mathematics, Physics, Chemistry, and more.",
      award: "Pearson Edexcel High Achievers Award 2022",
    }
  ];

  useGSAP(() => {
    // Animate the timeline line drawing down
    gsap.fromTo(".timeline-line", 
      { height: "0%" },
      {
        height: "100%",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      }
    );

    // Animate cards sliding in
    const cards = gsap.utils.toArray(".edu-card");
    cards.forEach((card: any, i) => {
      const isOdd = i % 2 !== 0; // Because flex-row-reverse happens on odd indexed groups in CSS
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
        x: isOdd ? 100 : -100, // slide from right if on the right, left if on the left
        opacity: 0,
        duration: 0.7,
        ease: "back.out(1.2)"
      });
    });

    // Animate the dots popping in
    const dots = gsap.utils.toArray(".edu-dot");
    dots.forEach((dot: any) => {
      gsap.from(dot, {
        scrollTrigger: {
          trigger: dot,
          start: "top 80%",
        },
        scale: 0,
        rotate: 180,
        duration: 0.5,
        ease: "back.out(2)"
      });
    });

  }, { scope: container });

  return (
    <section id="education" ref={container} className="py-24 bg-primary-teal text-white neo-border-y border-y-4 border-border-ink relative overflow-hidden">
      
      {/* Background Logos */}
      <div className="absolute top-[5%] -right-[5%] opacity-[0.07] pointer-events-none select-none grayscale rotate-[-15deg] w-[300px] md:w-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bracu.svg" alt="BRAC University" className="w-full h-auto" />
      </div>
      
      <div className="absolute top-[40%] -left-[5%] opacity-[0.07] pointer-events-none select-none grayscale rotate-[10deg] w-[250px] md:w-[400px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pearson.svg" alt="Pearson" className="w-full h-auto" />
      </div>

      <div className="absolute bottom-[5%] -right-[5%] opacity-[0.07] pointer-events-none select-none grayscale rotate-[-5deg] w-[250px] md:w-[450px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/edexcel.svg" alt="Edexcel" className="w-full h-auto" />
      </div>

      <div className="absolute bottom-[25%] -left-[5%] opacity-[0.07] pointer-events-none select-none grayscale rotate-[5deg] w-[200px] md:w-[350px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/british-council.svg" alt="British Council" className="w-full h-auto" />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <h2 className="text-5xl md:text-7xl font-black uppercase mb-16 text-center text-paper" style={{ textShadow: '4px 4px 0px #000' }}>Education & Awards</h2>
        
        {/* Changed from pseudo element before: to a dedicated div for GSAP animation */}
        <div className="timeline-container space-y-8 relative">
          
          {/* The animated line */}
          <div className="timeline-line absolute left-5 md:left-1/2 -ml-0.5 md:-ml-0.5 top-0 w-1 bg-border-ink origin-top z-0"></div>
          
          {educations.map((edu, idx) => (
            <div key={edu.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group z-10">
              
              {/* Timeline Icon / Dot */}
              <div className="edu-dot flex items-center justify-center w-10 h-10 rounded-none neo-border bg-accent-mint shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-border-ink shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-black relative z-20">
                {idx + 1}
              </div>
              
              {/* Card */}
              <Card className="edu-card w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-paper text-border-ink p-6 hover:-translate-y-2 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2 gap-4">
                  <h3 className="text-2xl font-black uppercase leading-tight">{edu.institution}</h3>
                  <span className="font-mono text-sm font-bold bg-primary-teal text-white px-2 py-1 neo-border inline-block w-max shrink-0">
                    {edu.period}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-primary-dark mb-4">{edu.degree}</h4>
                <p className="font-body text-base mb-4">{edu.description}</p>
                {edu.award && (
                  <div className="inline-block w-fit max-w-full text-left bg-[#ffb703] text-border-ink px-3 py-2 font-bold font-mono text-[10px] sm:text-xs md:text-sm uppercase neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] -rotate-1 hover:rotate-0 transition-transform">
                    🏅 {edu.award}
                  </div>
                )}
              </Card>
              
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
