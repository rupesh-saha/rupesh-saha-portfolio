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
      <div className="w-full md:w-[45%] flex items-center justify-center relative order-1 md:order-2 h-[400px] md:h-auto mt-12 md:mt-0">
        
        {/* The Frame - Simple Pop-Out Design */}
        <div className="relative w-[280px] h-[350px] md:w-[350px] md:h-[450px] flex items-end justify-center group mt-16 md:mt-8">
           
           {/* Solid Background Shape */}
           <div className="absolute bottom-0 w-full h-[80%] md:h-[85%] bg-[#2c7599] border-[6px] border-border-ink shadow-[16px_16px_0_rgba(0,0,0,1)] rounded-[40px]"></div>
           
           {/* The Image (Pops out of the top, permanently B&W) */}
           <div className="relative z-10 w-[115%] md:w-[120%] h-full flex items-end justify-center pointer-events-none">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img 
               src="/rupesh.png" 
               alt="Rupesh Saha" 
               className="w-full h-auto object-contain object-bottom grayscale contrast-125"
               onError={(e) => {
                 e.currentTarget.style.display = 'none';
               }}
             />
           </div>
        </div>

        {/* Floating Stickers (Positioned relative to the whole right column) */}
        <div className="sticker-1 absolute top-[5%] left-[5%] md:left-[-5%] bg-primary-teal neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-4 rounded-xl rotate-[-12deg] z-30">
          <Code size={40} className="text-white" />
        </div>
        
        <div className="sticker-2 absolute top-[20%] right-[0%] md:right-[-10%] bg-[#ffb703] neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-3 rounded-full rotate-[15deg] z-30">
          <Eye size={36} className="text-border-ink" />
        </div>
        
        <div className="sticker-3 absolute bottom-[10%] left-[0%] md:left-[-15%] bg-[#fb8500] neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-4 rounded-2xl rotate-[-5deg] z-30">
          <Zap size={40} className="text-white" />
        </div>

        {/* Available for work pill */}
        <div className="absolute bottom-10 right-4 md:right-[-20px] bg-white text-border-ink neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] px-4 py-2 rounded-full font-bold font-mono text-sm flex items-center gap-2 z-40 rotate-[-2deg]">
          <span className="w-2 h-2 bg-accent-mint rounded-full animate-pulse border border-border-ink"></span>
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
