import { HelpCircle, Plus } from "lucide-react";

const faqs = [
    {
      question: "Where does Rupesh Saha work?",
      answer: "Rupesh Saha is a web developer at Shams Digital and the founder and Director of Software Engineering at Rootline Lab."
    },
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

export function FAQ() {
  const colors = ["bg-bg-light", "bg-accent-mint", "bg-paper", "bg-primary-dark text-white"];
  return (
    <section id="faq" className="bg-grid border-b-4 border-border-ink px-4 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 flex items-center gap-4 text-3xl font-black uppercase md:text-5xl">
          <HelpCircle aria-hidden="true" className="shrink-0" /> Frequently asked questions
        </h2>
        {faqs.map(({ question, answer }, index) => (
          <details key={question} name="portfolio-faq" open={index === 0} className={`group neo-border neo-shadow mb-6 ${colors[index % colors.length]}`}>
            <summary className="flex cursor-pointer items-center justify-between gap-3 p-5 text-xl font-bold md:p-6">
              {question}
              <Plus aria-hidden="true" className="shrink-0 group-open:rotate-45" />
            </summary>
            <p className="px-5 pb-5 text-lg md:px-6">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
