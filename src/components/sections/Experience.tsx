import Image from "next/image";
import { ArrowUpRight, Zap } from "lucide-react";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b-4 border-border-ink bg-canvas px-5 py-12 text-border-ink sm:px-10 lg:px-16 lg:py-20"
    >
      <div className="neo-border mx-auto grid max-w-6xl bg-paper shadow-[5px_5px_0_var(--color-border-ink)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:shadow-[9px_9px_0_var(--color-border-ink)]">
        <div className="bg-grid flex items-center border-b-[3px] border-border-ink bg-accent-mint px-4 py-5 sm:px-7 lg:border-r-[3px] lg:border-b-0">
          <h2
            id="experience-heading"
            className="font-heading text-[clamp(1.25rem,5.4vw,2.8rem)] leading-none tracking-tight uppercase lg:text-[clamp(1.75rem,2.65vw,2.8rem)]"
          >
            Experience.
          </h2>
        </div>

        <div>
          <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3 px-4 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:px-7 sm:py-6">
            <span className="neo-border neo-shadow grid size-11 -rotate-6 place-items-center bg-bg-light sm:size-13">
              <Zap aria-hidden="true" size={20} />
            </span>
            <div>
              <h3 className="text-xl leading-tight font-bold sm:text-2xl">Shams Digital</h3>
              <p className="mt-1 text-sm text-border-ink/75 sm:text-base">
                Web Developer · Full-time · Remote
              </p>
            </div>
            <p className="col-start-2 font-mono text-xs text-border-ink/70 sm:col-start-auto">
              <time dateTime="2026-10">Oct 2026</time> – Present
            </p>
            <a href="#client-work" className="col-span-full w-fit font-mono text-sm font-bold underline underline-offset-4 hover:text-primary-dark">
              See my client projects ↓
            </a>
          </article>

          <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-3 border-t-2 border-border-ink px-4 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:px-7 sm:py-6">
            <Image
              src="/rootline-lab-logo.webp"
              alt=""
              width={52}
              height={52}
              className="neo-border neo-shadow size-11 rotate-6 sm:size-13"
            />
            <div>
              <h3 className="text-xl leading-tight font-bold sm:text-2xl">Rootline Lab</h3>
              <p className="mt-1 text-sm text-border-ink/75 sm:text-base">
                Founder &amp; Director of Software Engineering
              </p>
              <p className="mt-3 max-w-prose text-sm leading-relaxed">
                I started Rootline Lab, and I lead the engineering behind what we build.
              </p>
            </div>
            <a
              href="https://root-line-lab.vercel.app/"
              aria-label="Visit Rootline Lab"
              className="neo-border neo-shadow neo-shadow-hover col-start-2 inline-flex min-h-11 w-fit items-center gap-2 bg-accent-mint px-3 font-mono text-xs font-bold whitespace-nowrap uppercase focus-visible:outline-2 focus-visible:outline-offset-4 sm:col-start-auto"
            >
              Visit site
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
