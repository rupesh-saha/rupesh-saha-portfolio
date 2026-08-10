"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, AlertOctagon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-grid relative overflow-hidden">
      {/* Decorative floating elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-[10%] hidden md:block"
      >
        <div className="w-24 h-24 bg-[var(--color-flame)] neo-border neo-shadow transform -rotate-12 flex items-center justify-center">
          <span className="text-4xl font-bold text-white">?!</span>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-32 right-[15%] hidden md:block"
      >
        <div className="w-20 h-20 bg-[var(--color-accent-mint)] neo-border neo-shadow rounded-full flex items-center justify-center">
          <AlertOctagon size={32} strokeWidth={3} />
        </div>
      </motion.div>

      <div className="max-w-2xl w-full neo-card bg-[var(--color-paper)] p-8 md:p-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
        >
          <h1 className="text-8xl md:text-9xl font-black text-[var(--color-flame)] mb-4" style={{ textShadow: "4px 4px 0px var(--color-border-ink)" }}>
            404
          </h1>
          
          <div className="bg-[var(--color-bg-light)] neo-border p-4 mb-8 inline-block transform -rotate-2">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Page Not Found
            </h2>
          </div>
          
          <p className="text-lg md:text-xl font-medium mb-10 max-w-md mx-auto">
            Looks like you've wandered off the grid. The page you are looking for doesn't exist or has been moved.
          </p>

          <Link href="/" passHref>
            <motion.button 
              className="neo-button bg-[var(--color-primary-teal)] text-white px-8 py-4 text-xl flex items-center justify-center gap-3 w-full sm:w-auto mx-auto group hover:bg-[var(--color-primary-dark)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Home size={24} strokeWidth={3} className="group-hover:-translate-y-1 transition-transform" />
              <span>Return Home</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
      
      {/* Marquee effect at bottom for extra neo-brutalist vibe */}
      <div className="absolute bottom-0 w-full overflow-hidden bg-[var(--color-accent-mint)] neo-border-t py-2 border-t-3 border-[var(--color-border-ink)] z-0">
        <div className="whitespace-nowrap animate-marquee font-bold uppercase tracking-widest text-[var(--color-border-ink)]">
          &nbsp;ERROR 404 &bull; PAGE NOT FOUND &bull; LOST IN SPACE &bull; ERROR 404 &bull; PAGE NOT FOUND &bull; LOST IN SPACE &bull; ERROR 404 &bull; PAGE NOT FOUND &bull; LOST IN SPACE &bull; ERROR 404 &bull; PAGE NOT FOUND &bull; LOST IN SPACE
        </div>
      </div>
    </div>
  );
}
