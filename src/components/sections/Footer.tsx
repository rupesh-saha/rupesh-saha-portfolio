import { siteConfig } from "@/data/config";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ObfuscatedContact } from "@/components/ui/RevealContact";

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-border-ink text-paper relative overflow-hidden border-t-8 border-primary-teal pt-12">
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 pb-16 md:pb-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-16 md:gap-12">
           
           {/* Huge Name & Bio */}
           <div className="flex flex-col w-full md:w-1/2">
              <h2 className="text-[15vw] md:text-[8vw] font-black uppercase leading-[0.8] tracking-tighter mb-2 hover:text-accent-mint transition-colors cursor-default">
                RUPESH
              </h2>
              <h2 className="text-[15vw] md:text-[8vw] font-black uppercase leading-[0.8] tracking-tighter text-primary-teal mb-8">
                SAHA
              </h2>
              <p className="font-mono text-sm md:text-base font-bold opacity-80 max-w-md border-l-4 border-accent-mint pl-4">
                Building scalable web applications, solving complex problems, and engineering for the future.
              </p>
           </div>
           
           {/* Navigation & Contact Grids */}
           <div className="w-full md:w-1/2 flex flex-col sm:flex-row gap-12 md:justify-end mt-auto">
             
             {/* Connect */}
             <div className="flex flex-col gap-4">
                <h4 className="text-xl font-black uppercase text-accent-mint mb-2 flex items-center gap-2">
                  <span className="w-3 h-3 bg-accent-mint block"></span> Socials
                </h4>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit">
                  GitHub <ArrowUpRight size={18} />
                </a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit">
                  LinkedIn <ArrowUpRight size={18} />
                </a>
                <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit">
                  Facebook <ArrowUpRight size={18} />
                </a>
             </div>
             
             {/* Contact */}
             <div className="flex flex-col gap-4">
                <h4 className="text-xl font-black uppercase text-secondary-teal mb-2 flex items-center gap-2">
                  <span className="w-3 h-3 bg-secondary-teal block"></span> Contact
                </h4>
                <a href={`mailto:${siteConfig.email}`} className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit break-all">
                  Email <ArrowUpRight size={18} />
                </a>
                <ObfuscatedContact type="whatsapp" className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit">
                  WhatsApp <ArrowUpRight size={18} />
                </ObfuscatedContact>
                <ObfuscatedContact type="phone" className="font-mono font-bold text-lg uppercase flex items-center gap-1 hover:text-primary-teal hover:-translate-y-1 transition-transform w-fit">
                  Direct Call <ArrowUpRight size={18} />
                </ObfuscatedContact>
             </div>
           </div>
           
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-bg-light text-border-ink py-6 border-t-[6px] border-border-ink">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 font-mono font-bold text-sm md:text-base uppercase text-center md:text-left">
           <p>© {year} {siteConfig.name}. All rights reserved.</p>
           <p className="flex items-center gap-2">
             Engineered with <span className="text-red-600 text-xl">♥</span> & Brutalism
           </p>
        </div>
      </div>
      
    </footer>
  );
}
