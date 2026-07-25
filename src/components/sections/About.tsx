"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animation for the text lines
      gsap.from(".reveal-text", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.out",
      });

      // Floating effect on the badges
      gsap.to(".badge-parallax", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "sine.inOut",
        stagger: 0.3,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="py-24 md:py-32 bg-primary-dark text-white neo-border-y relative overflow-hidden"
    >
      
      {/* Decorative background element */}
      <div className="absolute -top-20 -right-20 text-[20vw] font-black opacity-10 pointer-events-none select-none leading-none">
        ABOUT
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        <div className="mb-12 flex items-center gap-6 reveal-text">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">The Manifesto</h2>
          <div className="h-2 flex-1 bg-border-ink neo-border bg-paper"></div>
        </div>
        
        <div ref={textRef} className="max-w-6xl font-black uppercase text-3xl md:text-5xl lg:text-6xl leading-[1.3] md:leading-[1.4] tracking-tight">
          
          <div className="reveal-text overflow-hidden py-3 md:py-4">
            I am an undergraduate at <span className="inline-block bg-paper text-black px-4 py-1 md:py-2 neo-border neo-shadow-hover -rotate-2 badge-parallax mx-2 mt-2 md:mt-0">BRAC University</span> 
          </div>
          
          <div className="reveal-text overflow-hidden py-2">
            with a relentless passion for building
          </div>
          
          <div className="reveal-text overflow-hidden py-3 md:py-4">
            scalable applications using the <span className="inline-block bg-accent-mint text-black px-4 py-1 md:py-2 neo-border neo-shadow-hover rotate-1 badge-parallax mx-2 mt-2 md:mt-0">MERN Stack</span>
          </div>

          <div className="reveal-text overflow-hidden py-2 mt-4 md:mt-8">
            I obsess over clean code and 
          </div>

          <div className="reveal-text overflow-hidden py-3 md:py-4">
            sharpen my logic through <span className="inline-block bg-paper text-black px-4 py-1 md:py-2 neo-border neo-shadow-hover -rotate-1 badge-parallax mx-2 mt-2 md:mt-0">DSA & Problem Solving</span>
          </div>

          <div className="reveal-text overflow-hidden py-2 mt-4 md:mt-8">
            My ultimate goal? To shape the future through 
          </div>

          <div className="reveal-text overflow-hidden py-3 md:py-4">
            Software Engineering and <span className="inline-block bg-secondary-teal text-white px-4 py-1 md:py-2 neo-border neo-shadow-hover rotate-2 badge-parallax mx-2 mt-2 md:mt-0">AI / ML</span>
          </div>

          <div className="reveal-text overflow-hidden py-2 mt-4 md:mt-8">
            When I'm off the keyboard, you'll find me
          </div>

          <div className="reveal-text overflow-hidden py-3 md:py-4">
            analyzing <span className="inline-block bg-accent-mint text-black px-4 py-1 md:py-2 neo-border neo-shadow-hover -rotate-2 badge-parallax mx-2 mt-2 md:mt-0">El Clásico Tactics</span> or <span className="inline-block bg-paper text-black px-4 py-1 md:py-2 neo-border neo-shadow-hover rotate-1 badge-parallax mx-2 mt-2 md:mt-0">Painting</span>
          </div>
        </div>

        {/* Bottom stats/details */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 reveal-text">
           <div className="bg-paper text-black neo-border p-6 flex flex-col justify-center items-center neo-shadow hover:-translate-y-1 transition-transform">
              <span className="text-4xl md:text-6xl font-black">2025</span>
              <span className="font-mono font-bold text-sm uppercase mt-2">Started Degree</span>
           </div>
           <div className="bg-secondary-teal text-white neo-border p-6 flex flex-col justify-center items-center neo-shadow hover:-translate-y-1 transition-transform">
              <span className="text-4xl md:text-6xl font-black">2029</span>
              <span className="font-mono font-bold text-sm uppercase mt-2">Graduation</span>
           </div>
           <div className="col-span-2 bg-f0f3bd text-black neo-border p-6 flex flex-col justify-center neo-shadow hover:-translate-y-1 transition-transform">
              <h4 className="text-2xl font-black uppercase mb-2">Location</h4>
              <p className="font-mono text-lg font-bold">Dhaka, Bangladesh</p>
              <div className="w-full h-2 bg-border-ink mt-auto"></div>
           </div>
        </div>

      </div>
    </section>
  );
}
