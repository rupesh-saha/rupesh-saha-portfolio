import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { siteConfig } from "@/data/config";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rupesh Saha",
    url: "https://rupesh-saha.vercel.app",
    "@id": "https://rupesh-saha.vercel.app/#rupesh",
    image: "https://rupesh-saha.vercel.app/rupesh.webp",
    jobTitle: "Full-Stack Developer",
    worksFor: [
      { "@type": "Organization", name: "Shams Digital" },
      {
        "@type": "Organization",
        name: "Rootline Lab",
        url: "https://root-line-lab.vercel.app/",
        founder: { "@id": "https://rupesh-saha.vercel.app/#rupesh" },
      },
    ],
    sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Decorative Background Shapes */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[-5%] w-32 h-32 bg-primary-teal rounded-full neo-border neo-shadow"></div>
        <div className="absolute top-[20%] right-[5%] w-24 h-24 bg-f0f3bd rotate-12 neo-border neo-shadow"></div>
        <div className="absolute top-[60%] left-[10%] w-16 h-16 bg-accent-mint rounded-full neo-border neo-shadow"></div>
        <div className="absolute bottom-[20%] right-[-2%] w-40 h-40 bg-flame rounded-full neo-border neo-shadow"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-2 sm:px-4 md:px-8 mt-2 sm:mt-4 md:mt-8 mb-16">
        <div className="bg-paper border-[4px] md:border-[6px] border-border-ink rounded-[20px] sm:rounded-[30px] md:rounded-[50px] shadow-[4px_4px_0_rgba(0,0,0,1)] md:shadow-[20px_20px_0_rgba(0,0,0,1)] overflow-hidden flex flex-col">
          <Navbar />
          <main className="flex-grow w-full">
            <Hero />
            <Experience />
            <About />
            <Skills />
            <Education />
            <Projects />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
