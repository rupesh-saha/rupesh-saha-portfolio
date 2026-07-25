"use client";

import { siteConfig } from "@/data/config";
import { Button } from "../ui/Button";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Eye, Code, Zap } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Fade in left content
    gsap.from(".hero-text > *", {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
    });

    // Pop in the avatar frame
    gsap.from(".hero-avatar", {
      scale: 0.8,
      opacity: 0,
      rotate: -5,
      duration: 1,
      ease: "elastic.out(1, 0.7)",
      delay: 0.3,
    });

    // Float animations for stickers
    gsap.to(".sticker-1", {
      y: -15,
      rotate: 5,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "sine.inOut"
    });
    
    gsap.to(".sticker-2", {
      y: 15,
      rotate: -10,
      repeat: -1,
      yoyo: true,
      duration: 2.5,
      ease: "sine.inOut",
      delay: 0.5
    });
    
    gsap.to(".sticker-3", {
      y: -10,
      x: 10,
      rotate: 15,
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: "sine.inOut",
      delay: 1
    });

  }, { scope: container });

  return (
    <section id="hero" ref={container} className="min-h-[85vh] bg-paper flex flex-col border-b-4 border-border-ink relative overflow-hidden">
      
      {/* Main Hero Content */}
      <div className="flex-grow flex flex-col md:flex-row items-center justify-between gap-12 py-12 md:py-16 px-6 md:px-16 relative">
        
        {/* LEFT SIDE: Typography */}
        <div className="hero-text w-full md:w-[55%] flex flex-col justify-center relative z-20 order-2 md:order-1">
        <p className="font-mono text-lg md:text-xl font-bold text-border-ink/70 mb-4">
          Hi, my name is Rupesh Saha.
        </p>
        
        <h1 className="text-[11vw] md:text-[7vw] lg:text-[6vw] font-black uppercase leading-[0.9] tracking-tighter mb-8 text-border-ink">
          I ENGINEER FOR <br /> THE WEB.
        </h1>
        
        <p className="text-lg md:text-xl font-body text-border-ink/80 mb-10 max-w-xl">
          I'm a Full-Stack Developer specializing in the MERN stack. I build scalable, high-performance web applications with uncompromising aesthetics.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mt-12 w-full md:w-auto">
          <Link href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto text-center bg-border-ink text-paper text-xl md:text-2xl font-black uppercase py-4 px-8 neo-shadow hover:-translate-y-2 hover:shadow-[12px_12px_0_rgba(2,128,144,1)] transition-all">
            Download Resume
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE: Floating Avatar */}
      <div className="w-full md:w-[45%] flex items-center justify-center relative order-1 md:order-2 h-[400px] md:h-auto">
        
        {/* The Frame */}
        <div className="hero-avatar relative w-[280px] h-[320px] md:w-[380px] md:h-[450px] bg-[#fb8500] neo-border shadow-[12px_12px_0_rgba(0,0,0,1)] rounded-[40px] rounded-br-[120px] rounded-tl-[100px] flex items-end justify-center overflow-hidden group">
           {/* eslint-disable-next-line @next/next/no-img-element */}
           <img 
             src="/avatar.png" 
             alt="Rupesh Saha" 
             className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 object-top"
             onError={(e) => {
               e.currentTarget.style.display = 'none';
               if (e.currentTarget.parentElement) {
                 e.currentTarget.parentElement.innerHTML = '<span class="text-[150px] font-black text-white self-center">R</span>';
               }
             }}
           />
        </div>

        {/* Floating Stickers */}
        <div className="sticker-1 absolute top-[10%] left-[10%] md:left-[5%] bg-accent-mint neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-4 rounded-xl rotate-[-12deg] z-30">
          <Code size={40} className="text-border-ink" />
        </div>
        
        <div className="sticker-2 absolute top-[30%] right-[10%] md:right-[0%] bg-[#ffb703] neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-3 rounded-full rotate-[15deg] z-30">
          <Eye size={36} className="text-border-ink" />
        </div>
        
        <div className="sticker-3 absolute bottom-[15%] left-[5%] md:left-[-5%] bg-primary-teal neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-4 rounded-2xl rotate-[-5deg] z-30">
          <Zap size={40} className="text-white" />
        </div>

        {/* Available for work pill */}
        <div className="absolute bottom-6 right-10 md:right-4 bg-accent-mint text-border-ink neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] px-4 py-2 rounded-full font-bold font-mono text-sm flex items-center gap-2 z-40 rotate-[-2deg]">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse border border-border-ink"></span>
          Let's Collaborate
        </div>

      </div>
      </div>

      {/* Marquee Ticker at the bottom of the Hero */}
      <div className="w-full bg-border-ink text-paper py-3 md:py-4 overflow-hidden flex z-30 border-t-4 border-border-ink mt-auto">
          <div className="flex whitespace-nowrap animate-marquee items-center">
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Full-Stack Engineer</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Creative Developer</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Problem Solver</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">MERN Stack Enthusiast</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
          </div>
          <div className="flex whitespace-nowrap animate-marquee items-center" aria-hidden="true">
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Full-Stack Engineer</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Creative Developer</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">Problem Solver</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
            <span className="text-xl md:text-2xl font-black uppercase mx-8">MERN Stack Enthusiast</span>
            <span className="text-xl md:text-2xl font-black uppercase text-accent-mint mx-8">*</span>
          </div>
      </div>

    </section>
  );
}
