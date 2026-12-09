import { siteConfig } from "@/data/config";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Code, Zap } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="xl:min-h-[85vh] bg-paper flex flex-col border-b-4 border-border-ink relative overflow-hidden">
      
      {/* Main Hero Content */}
      <div className="flex-grow flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7 xl:gap-12 py-6 md:py-10 xl:py-16 px-4 sm:px-6 md:px-7 xl:px-16 relative">
        
        {/* LEFT SIDE: Typography */}
        <div className="hero-text w-full md:w-[55%] flex flex-col justify-center relative z-20 order-1">
        <p className="font-mono text-sm md:text-xl font-bold text-border-ink/70 mb-4">
          Hi, my name is Rupesh Saha.
        </p>
        
        <h1 className="text-[11vw] md:text-[7vw] lg:text-[6vw] font-black uppercase leading-[0.9] tracking-tighter mb-4 md:mb-8 text-border-ink">
          I ENGINEER FOR <br /> THE WEB.
        </h1>
        
        <p className="text-base md:text-xl font-body text-border-ink/80 mb-5 md:mb-10 max-w-xl">
          I’m a Full-Stack Developer specializing in the MERN stack. I build scalable, high-performance web applications with uncompromising aesthetics.
        </p>
        
        {/* Action Buttons */}
        <div className="grid w-full grid-cols-2 gap-2 text-xs min-[400px]:text-sm sm:flex sm:flex-wrap sm:gap-4 md:text-base">
          <Link href="#projects" className="neo-border neo-shadow neo-shadow-hover inline-flex items-center justify-center gap-2 bg-accent-mint min-h-11 px-2 py-3 sm:px-5 font-black uppercase text-border-ink">
            View my work <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <Link href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="neo-border neo-shadow neo-shadow-hover bg-paper min-h-11 px-2 py-3 sm:px-5 text-center font-black uppercase text-border-ink">
            Download Resume
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE: Floating Avatar */}
      <div className="w-full md:w-[45%] flex items-center justify-center relative order-2 h-[245px] md:h-auto mt-2 md:mt-0">
        
        {/* The Frame - Simple Pop-Out Design */}
        <div className="relative w-[176px] h-[220px] md:w-[clamp(205px,25vw,350px)] md:h-auto md:aspect-[7/9] flex items-end justify-center group mt-2 md:mt-8">
           
           {/* Solid Background Shape */}
           <div className="absolute bottom-0 w-full h-[80%] md:h-[85%] bg-[#2c7599] border-[6px] border-border-ink shadow-[16px_16px_0_rgba(0,0,0,1)] rounded-[40px]"></div>
           
           {/* The Image (Pops out of the top, permanently B&W) */}
           <div className="relative z-10 w-[115%] md:w-[120%] h-full flex items-end justify-center pointer-events-none">
             <Image 
               src="/rupesh.webp"
               alt="Rupesh Saha" 
               width={768}
               height={1024}
               sizes="(min-width: 768px) min(30vw, 420px), 205px"
               preload
               className="w-full h-auto object-contain object-bottom grayscale contrast-125"
             />
           </div>
        </div>

        {/* Floating Stickers (Positioned relative to the whole right column) */}
        <div className="sticker-1 absolute top-[5%] left-[5%] md:left-[-5%] bg-primary-teal neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-2 md:p-4 max-md:[&>svg]:size-6 rounded-xl rotate-[-12deg] z-30">
          <Code size={40} className="text-white" />
        </div>
        
        <div className="sticker-2 absolute top-[20%] right-[0%] md:right-0 xl:right-[-10%] bg-[#ffb703] neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-2 md:p-3 max-md:[&>svg]:size-6 rounded-full rotate-[15deg] z-30">
          <Eye size={36} className="text-border-ink" />
        </div>
        
        <div className="sticker-3 absolute bottom-[10%] left-[0%] md:left-[-15%] bg-[#fb8500] neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] p-2 md:p-4 max-md:[&>svg]:size-6 rounded-2xl rotate-[-5deg] z-30">
          <Zap size={40} className="text-white" />
        </div>

        {/* Available for work pill */}
        <div className="absolute bottom-0 md:bottom-10 right-1 md:right-0 xl:right-[-20px] bg-white text-border-ink neo-border shadow-[4px_4px_0_rgba(0,0,0,1)] px-4 py-2 rounded-full font-bold font-mono text-sm flex items-center gap-2 z-40 rotate-[-2deg]">
          <span className="w-2 h-2 bg-accent-mint rounded-full animate-pulse border border-border-ink"></span>
          Let’s Collaborate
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
