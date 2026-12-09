export interface Project {
  id: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  techStack: string[];
  focus: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  challenges: string;
  futureImprovements: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "aerio",
    name: "Aerio",
    image: "/aerio.webp",
    color: "bg-secondary-teal",
    techStack: ["Next.js", "Tailwind CSS v4", "GSAP", "Framer Motion", "React Three Fiber", "Next.js AI SDK", "Groq", "BetterAuth"],
    focus: "LLM Integration",
    description: "A high-performance e-commerce platform that redefines the shopping experience for smart air purifiers. It combines an editorial-style interface with fluid GSAP animations and an intelligent, Groq-powered AI Concierge to provide real-time, tailored product recommendations.",
    liveUrl: "https://aerio-air.vercel.app/",
    githubUrl: "https://github.com/rupesh-saha/Aerio",
    challenges: "Implementing a highly performant, immersive premium UI using GSAP, Framer Motion, and Lenis while seamlessly integrating a Groq-powered AI shopping assistant for real-time tailored recommendations.",
    futureImprovements: "Expand the AI Concierge to include voice-based interactions and introduce AR capabilities to virtually place purifiers in the user's room.",
  },
  {
    id: "2",
    slug: "larana-med",
    name: "Larana-Med",
    image: "/larana-med.webp",
    color: "bg-primary-teal",
    techStack: ["Next.js", "Tailwind CSS", "HeroUI", "Better Auth", "JWT"],
    focus: "Healthcare Architecture",
    description: "A premium, full-stack healthcare platform designed to connect patients with top medical professionals seamlessly. Built with a focus on modern UI/UX principles, robust backend security, and a real-time smart search system.",
    liveUrl: "https://larana-med.vercel.app/",
    githubUrl: "https://github.com/rupesh-saha/Larana-Med",
    challenges: "Implementing a highly optimized real-time smart search system and an interactive booking flow without compromising on backend JWT security and data integrity.",
    futureImprovements: "Implement AI-powered preliminary symptom checking and integrate video consultations.",
  },
  {
    id: "3",
    slug: "arrow-work",
    name: "Arrow-Work",
    image: "/arrow-work.webp",
    color: "bg-primary-dark", 
    techStack: ["Next.js", "Tailwind CSS", "Stripe Checkout", "Recharts", "BetterAuth"],
    focus: "Role-Based Access Control",
    description: "A full-stack freelance marketplace facilitating quick, one-time jobs. It supports three distinct user roles (Admin, Client, Freelancer) with tailored dashboards, server-side route guards, and secure transaction processing.",
    liveUrl: "https://arrow-work.vercel.app/",
    githubUrl: "https://github.com/rupesh-saha/Arrow-Work",
    challenges: "Engineering a secure Role-Based Access Control (RBAC) system alongside integrating Stripe Checkout for reliable freelance task payments.",
    futureImprovements: "Introduce a smart matching algorithm to automatically recommend the best freelancers based on the job description and client history.",
  },
  {
    id: "4",
    slug: "terrann-interior",
    name: "Terrann-Interior",
    image: "/terrann-interior.webp",
    color: "bg-accent-mint",
    techStack: ["Next.js App Router", "Tailwind CSS", "BetterAuth", "Google OAuth"],
    focus: "Zero-Layout-Shift UI",
    description: "My personal masterclass in designing a breathtaking, premium user interface. It is an architectural tile gallery that prioritizes high-end aesthetics, fluid typography, and pixel-perfect responsive layouts to deliver a truly luxurious user experience.",
    liveUrl: "https://terrann-interior.vercel.app/",
    githubUrl: "https://github.com/rupesh-saha/Terrann-Interior",
    challenges: "Building a zero-layout-shift real-time search filtering system that processes client-side arrays instantly without triggering additional network requests.",
    futureImprovements: "Add a 3D visualizer feature where users can preview premium tiles dynamically in a virtual room environment.",
  }
];
