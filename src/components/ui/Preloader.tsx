"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
  "Hello", // English
  "Hola", // Spanish
  "नमस्ते", // Hindi
  "নমস্কার", // Bangla
  "Bonjour", // French
  "Hallo", // Dutch
  "안녕하세요", // Korean
  "Let's Go" // Final impact word
];

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    // Total duration around 2.4s
    const totalDuration = 2400;
    
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, totalDuration);

    // Percentage counter logic
    const intervalTime = totalDuration / 100;
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => {
      clearTimeout(loadingTimer);
      clearInterval(progressInterval);
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    if (index >= greetings.length - 1) return;
    
    const wordTimer = setTimeout(() => {
      setIndex(prev => prev + 1);
    }, 280); // Change word every 280ms for a better reading pace

    return () => clearTimeout(wordTimer);
  }, [index]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-border-ink text-paper overflow-hidden"
        >
          {/* Subtle Grid Overlay for architectural feel */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          {/* Top Left Branding */}
          <div className="absolute top-8 left-8 overflow-hidden">
            <motion.p 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
              className="font-mono text-sm uppercase tracking-widest opacity-60"
            >
              RUPESH SAHA ©2026
            </motion.p>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center min-h-[160px] w-full">
            {/* The greeting text sliding up */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={index}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-paper whitespace-nowrap"
              >
                {greetings[index]}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Bottom Right Percentage Counter */}
          <div className="absolute bottom-8 right-8 overflow-hidden">
            <motion.p 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
              className="font-mono text-5xl md:text-8xl font-black text-primary-teal"
              style={{ textShadow: '2px 2px 0px #fff' }}
            >
              {progress}%
            </motion.p>
          </div>
          
          {/* Progress Loading Bar (Brutalist style) */}
          <div className="absolute bottom-0 left-0 w-full h-2 md:h-4 bg-transparent border-t-2 border-white/10">
             <motion.div 
               className="h-full bg-paper"
               style={{ width: `${progress}%` }}
               transition={{ ease: "linear" }}
             />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
