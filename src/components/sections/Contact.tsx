"use client";

import { siteConfig } from "@/data/config";
import { ObfuscatedContact } from "@/components/ui/RevealContact";
import { Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Contact() {
  const container = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useGSAP(() => {
    // Header reveal
    gsap.from(".contact-header", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
    });

    // Form fields stagger
    gsap.from(".contact-field", {
      scrollTrigger: {
        trigger: ".contact-form",
        start: "top 75%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "back.out(1.2)",
    });

    // Info blocks stagger
    gsap.from(".contact-info-block", {
      scrollTrigger: {
        trigger: ".contact-info",
        start: "top 80%",
      },
      scale: 0.8,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: "power3.out",
    });

  }, { scope: container });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "8c36c6f7-ee14-4771-8ca7-9a562df20b2c",
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={container} className="py-24 md:py-32 bg-primary-dark text-white overflow-hidden relative">

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-teal rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">

        {/* Massive Header */}
        <div className="overflow-hidden mb-16 md:mb-24">
          <h2 className="contact-header text-[10vw] md:text-[8vw] font-black uppercase leading-[0.85] tracking-tighter text-paper" style={{ textShadow: '6px 6px 0px rgba(0,0,0,1)' }}>
            LET'S WORK <br /> <span className="text-accent-mint">TOGETHER</span>
          </h2>
        </div>

        <div className="flex flex-col xl:flex-row gap-16 xl:gap-24">

          {/* Left Column: Massive Form */}
          <div className="w-full xl:w-2/3 contact-form relative">
            {status === 'success' ? (
              <div className="bg-accent-mint text-border-ink p-12 neo-border neo-shadow flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <h3 className="text-5xl md:text-7xl font-black uppercase mb-6">Message Sent!</h3>
                <p className="text-xl md:text-2xl font-bold font-mono">I'll get back to you as soon as possible.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-12 border-b-4 border-border-ink text-xl font-black uppercase hover:text-white transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="space-y-12" onSubmit={handleSubmit}>

                {status === 'error' && (
                  <div className="bg-red-500 text-white p-4 font-bold font-mono neo-border">
                    Something went wrong. Please check your API key or try again later.
                  </div>
                )}

                <div className="contact-field group">
                  <label htmlFor="name" className="block text-2xl font-black uppercase mb-2 group-focus-within:text-accent-mint transition-colors">01. What's your name?</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Peter Schmeichel*"
                    required
                    className="w-full bg-transparent border-0 border-b-[6px] border-paper focus:border-accent-mint text-2xl md:text-3xl xl:text-5xl font-black py-4 focus:outline-none focus:ring-0 placeholder:text-white/20 transition-colors rounded-none"
                  />
                </div>

                <div className="contact-field group">
                  <label htmlFor="email" className="block text-2xl font-black uppercase mb-2 group-focus-within:text-accent-mint transition-colors">02. What's your email?</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="peter@example.com*"
                    required
                    className="w-full bg-transparent border-0 border-b-[6px] border-paper focus:border-accent-mint text-2xl md:text-3xl xl:text-5xl font-black py-4 focus:outline-none focus:ring-0 placeholder:text-white/20 transition-colors rounded-none"
                  />
                </div>

                <div className="contact-field group">
                  <label htmlFor="message" className="block text-2xl font-black uppercase mb-2 group-focus-within:text-accent-mint transition-colors">03. Tell me about your project</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Rupesh, I have a crazy idea...*"
                    rows={3}
                    required
                    className="w-full bg-transparent border-0 border-b-[6px] border-paper focus:border-accent-mint text-xl md:text-4xl font-black py-4 focus:outline-none focus:ring-0 placeholder:text-white/20 transition-colors resize-none rounded-none"
                  ></textarea>
                </div>

                <div className="contact-field pt-8">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-accent-mint text-border-ink text-2xl md:text-4xl font-black uppercase py-4 px-4 md:py-8 md:px-8 flex items-center justify-between hover:bg-paper transition-colors neo-border neo-shadow group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send It'}</span>
                    <div className="bg-border-ink text-white p-4 rounded-full group-hover/btn:-rotate-45 transition-transform">
                      <Send size={32} />
                    </div>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Brutalist Info Blocks */}
          <div className="w-full xl:w-1/3 contact-info flex flex-col gap-8">

            <div className="contact-info-block bg-paper text-border-ink p-8 neo-border shadow-[8px_8px_0_rgba(0,0,0,1)] -rotate-2 hover:rotate-0 transition-transform">
              <h3 className="text-xl font-bold uppercase mb-4 border-b-4 border-border-ink pb-2">Direct Contact</h3>
              <a href={`mailto:${siteConfig.email}`} className="block text-[15px] xl:text-2xl font-extrabold mb-1 hover:text-primary-teal transition-colors">
                {siteConfig.email}
              </a>
              <a href={`mailto:${siteConfig.universityEmail}`} className="block text-sm xl:text-base font-bold mb-4 hover:text-primary-teal transition-colors opacity-80">
                {siteConfig.universityEmail}
              </a>
              <ObfuscatedContact type="phone" showText className="block text-lg font-bold font-mono text-left bg-border-ink text-paper px-3 py-1 neo-border hover:bg-primary-teal transition-colors mt-2" />
              <ObfuscatedContact type="whatsapp" showText className="block text-lg font-bold font-mono text-left bg-border-ink text-paper px-3 py-1 neo-border hover:bg-primary-teal transition-colors mt-2 opacity-80" />
            </div>

            <div className="contact-info-block bg-bg-light text-border-ink p-8 neo-border shadow-[8px_8px_0_rgba(0,0,0,1)] rotate-1 hover:rotate-0 transition-transform">
              <h3 className="text-xl font-bold uppercase mb-4 border-b-4 border-border-ink pb-2">Location</h3>
              <p className="text-2xl font-black">Dhaka,<br />Bangladesh</p>
              <p className="font-mono mt-2 font-bold opacity-70">23.8103° N, 90.4125° E</p>
            </div>

            <div className="contact-info-block mt-auto pt-8 border-t-4 border-white/20">
              <h3 className="text-xl font-bold uppercase mb-6 text-paper">Socials</h3>
              <div className="flex gap-4 flex-wrap">
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="bg-paper text-border-ink p-4 neo-border hover:bg-accent-mint hover:-translate-y-1 transition-all">
                  <FaGithub size={32} />
                </a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="bg-paper text-border-ink p-4 neo-border hover:bg-accent-mint hover:-translate-y-1 transition-all">
                  <FaLinkedin size={32} />
                </a>
                <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="bg-paper text-border-ink p-4 neo-border hover:bg-accent-mint hover:-translate-y-1 transition-all">
                  <FaFacebook size={32} />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
