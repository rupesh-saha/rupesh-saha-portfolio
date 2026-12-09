"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Experience", href: "/#experience" },
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Education", href: "/#education" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ];

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="w-full bg-transparent z-50 pt-1 md:pt-6 pb-2 relative">
        <div className="container mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between">
          <Link href="/" className="font-heading font-black text-2xl uppercase tracking-tighter text-border-ink">
            {siteConfig.name.split(" ")[0]} <span className="text-primary-teal">{siteConfig.name.split(" ")[1]}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-mono text-sm font-bold uppercase hover:text-primary-teal transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Button variant="primary" className="py-2 px-4 text-sm">
              <Link href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                Resume
              </Link>
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden neo-border min-h-11 min-w-11 grid place-items-center p-2 bg-paper z-[60] relative transition-transform hover:-translate-y-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[45] overflow-y-auto bg-bg-light pt-20 sm:pt-28 px-5 pb-8 flex flex-col gap-6 lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.4, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block font-heading text-3xl sm:text-4xl uppercase font-black border-b-4 border-border-ink pb-2 hover:text-primary-teal transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.7, duration: 0.4, ease: "easeOut" }}
              className="mt-2 sm:mt-8"
            >
              <Link href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="primary" className="w-full text-lg py-4">
                  Download Resume
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
