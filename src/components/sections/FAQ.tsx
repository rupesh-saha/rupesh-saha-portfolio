"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}

const FAQItem = ({ question, answer, isOpen, onClick, index }: FAQItemProps) => {
  const colors = [
    "bg-[var(--color-bg-light)]",
    "bg-[var(--color-accent-mint)]",
    "bg-[var(--color-flame)] text-[var(--color-paper)]",
    "bg-[var(--color-primary-teal)] text-[var(--color-paper)]",
  ];
  
  const bgColor = colors[index % colors.length];
  const isDarkText = index % colors.length < 2;

  return (
    <motion.div 
      className={`neo-border neo-shadow mb-6 overflow-hidden ${bgColor}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer transition-colors focus:outline-none"
      >
        <h3 className={`text-xl md:text-2xl font-bold font-heading ${isDarkText ? 'text-[var(--color-border-ink)]' : 'text-white'}`}>
          {question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`flex-shrink-0 ml-4 p-2 rounded-full border-2 border-current`}
        >
          {isOpen ? <Minus size={24} /> : <Plus size={24} />}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className={`p-5 md:p-6 pt-0 text-lg ${isDarkText ? 'text-gray-800' : 'text-gray-100'} font-medium border-t-2 border-current/20`}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are you available for freelance work or internships?",
      answer: "I am currently a Year 2 CSE undergraduate at BRAC University, but I am always open to exciting freelance projects, part-time roles, or internships. If you have a project in mind or a position open, I'd love to connect!"
    },
    {
      question: "What is your preferred tech stack for new projects?",
      answer: "My absolute go-to stack is Next.js and TypeScript, backed by the MERN ecosystem. For the frontend, I rely heavily on Tailwind CSS, GSAP, and Framer Motion for pixel-perfect animations. For the backend, I frequently use Prisma alongside PostgreSQL or MongoDB."
    },
    {
      question: "Do you handle UI/UX design, or just development?",
      answer: "Both! While my primary expertise is in Full-Stack Engineering, I have a strong foundation in design. I use tools like Photoshop, Illustrator, and Blender to conceptualize interfaces before building them—ensuring a premium, zero-layout-shift experience."
    },
    {
      question: "You mention AI in your goals. Are you an AI Engineer?",
      answer: "I am fundamentally a Software Engineer, but I actively integrate AI into my web applications. For example, I built a Groq-powered AI Concierge for my 'Aerio' project. My long-term vision is to bridge the gap between powerful AI models and beautiful web interfaces."
    },
    {
      question: "What do you do when you are not writing code?",
      answer: "When I step away from the keyboard, I love to switch gears creatively and analytically. You'll usually find me either painting on a canvas or deep-diving into football tactics—specifically analyzing classic El Clásico matches!"
    }
  ];

  return (
    <section id="faq" className="w-full py-20 px-4 md:px-8 bg-grid relative overflow-hidden border-b-4 border-border-ink">
      <div className="max-w-4xl mx-auto relative z-10">
        
        <div className="flex items-center gap-4 mb-12">
          <motion.div 
            className="w-16 h-16 bg-[var(--color-primary-teal)] neo-border neo-shadow flex items-center justify-center transform -rotate-6"
            whileHover={{ rotate: 0, scale: 1.1 }}
          >
            <HelpCircle size={32} className="text-white" strokeWidth={2.5} />
          </motion.div>
          <div>
            <h2 className="text-4xl md:text-6xl font-black uppercase text-[var(--color-border-ink)] tracking-tighter" style={{ textShadow: "3px 3px 0px var(--color-bg-light)" }}>
              F.A.Q
            </h2>
            <p className="text-xl font-bold uppercase text-[var(--color-primary-dark)]">
              Frequently Asked Questions
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              index={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
      
      {/* Decorative background shapes for Neo-Brutalism */}
      <motion.div 
        className="absolute top-10 right-[5%] w-20 h-20 bg-[var(--color-flame)] rounded-full border-4 border-black neo-shadow z-0 hidden md:block"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 left-[2%] w-24 h-24 bg-[var(--color-accent-mint)] border-4 border-black neo-shadow z-0 hidden lg:block transform rotate-12"
        animate={{ rotate: [12, -12, 12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};
