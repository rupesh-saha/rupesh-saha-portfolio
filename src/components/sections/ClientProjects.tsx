import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const clientProjects = [
  {
    title: "Liddle Adventures",
    url: "https://www.liddleadventures.com/",
    description: "Explore programs and curriculum at a Hillsville learning academy.",
    poster: "bg-[#ffdb81] text-[#173f33]",
    lettering: "font-heading tracking-tight",
    image: "/liddle-adventures-hero.webp",
  },
  {
    title: "Dos Toros Meat Market",
    url: "https://dostorosmeatmarket.com/",
    description: "A look inside the Danville market, from fresh cuts to weekly specials.",
    poster: "bg-[#7e2725] text-[#fff2d6]",
    lettering: "font-serif font-black uppercase",
    image: "/dos-toros-hero.webp",
  },
  {
    title: "Liddle Tykes",
    url: "https://www.liddletykes.com/",
    description: "A guide to childcare programs, tours, and enrollment in Galax.",
    poster: "bg-[#ded8ff] text-[#332659]",
    lettering: "font-heading tracking-tight",
    image: "/liddle-tykes-hero.webp",
  },
];

export function ClientProjects() {
  return (
    <section id="client-work" aria-labelledby="client-work-title" className="mb-12 scroll-mt-8 md:mb-28">
      <h3 id="client-work-title" className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-3 px-1 sm:mb-9 sm:px-2">
        <span className="relative isolate font-heading text-[clamp(1.75rem,7.8vw,3.5rem)] leading-none tracking-tight uppercase after:absolute after:inset-x-0 after:bottom-0 after:-z-10 after:h-[28%] after:-skew-x-12 after:bg-accent-mint">
          Client work
        </span>{" "}
        <span className="neo-border neo-shadow inline-block -rotate-3 bg-[#ffdb81] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-border-ink sm:text-sm">
          at Shams Digital
        </span>
      </h3>
      <div className="grid gap-5 sm:gap-8 px-1 sm:px-2 md:grid-cols-2 lg:grid-cols-3">
        {clientProjects.map(({ title, url, description, poster, lettering, image }) => (
          <a key={url} href={url} className="neo-border neo-shadow md:max-lg:last:col-span-2 md:max-lg:last:grid md:max-lg:last:grid-cols-2 md:max-lg:last:items-center group flex min-w-0 flex-col bg-paper text-border-ink focus-visible:outline-4 focus-visible:outline-offset-4 motion-safe:transition-transform lg:odd:-rotate-1 lg:even:rotate-1 motion-safe:hover:-translate-y-1 motion-safe:hover:rotate-0">
            <div className={`flex flex-1 flex-col border-b-[3px] border-border-ink ${poster}`}>
              <div className="relative mx-2.5 mt-3 sm:mx-4 sm:mt-5 border-[3px] border-black bg-white shadow-[4px_4px_0_black]">
                <Image
                  src={image}
                  alt={`${title} homepage`}
                  width={1120}
                  height={608}
                  sizes="(min-width: 1280px) 365px, (min-width: 1024px) 29vw, (min-width: 768px) 40vw, 90vw"
                  className="block h-auto w-full"
                />
                <span aria-hidden="true" className="absolute -top-2.5 left-4 h-4 w-14 -rotate-6 border border-black/40 bg-[#fff0ac]/90" />
              </div>
              <h4 className={`p-3.5 sm:p-5 text-3xl leading-none sm:text-4xl xl:text-5xl ${lettering}`}>{title}</h4>
            </div>
            <div className="p-3.5 sm:p-5">
              <p className="mb-4 text-sm leading-relaxed">{description}</p>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase group-hover:underline">
                Visit website <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
