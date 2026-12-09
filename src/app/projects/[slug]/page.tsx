import Image from "next/image";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { Metadata } from "next";

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    alternates: { canonical: `/projects/${project.slug}` },
    title: project.name,
    description: project.description,
    openGraph: {
      url: `/projects/${project.slug}`,
      title: `${project.name} | Rupesh Saha`,
      description: project.description,
      images: [{ url: project.image || "/og-image.jpg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Rupesh Saha`,
      description: project.description,
      images: [project.image || "/og-image.jpg"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        url: `https://rupesh-saha.vercel.app/projects/${project.slug}`,
        codeRepository: project.githubUrl,
        creator: { "@type": "Person", "@id": "https://rupesh-saha.vercel.app/#rupesh", name: "Rupesh Saha" },
        runtimePlatform: "Web",
        keywords: project.techStack,
      }).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="flex-grow bg-bg-light pt-8 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          
          <Link href="/#projects" className="inline-flex items-center gap-2 font-mono font-bold uppercase mb-8 hover:text-primary-teal transition-colors">
            <ArrowLeft size={20} /> Back to Projects
          </Link>

          {/* Hero Section */}
          <div className={`w-full h-64 md:h-96 ${project.color} neo-border mb-8 relative overflow-hidden flex items-center justify-center`}>
            {project.image ? (
              <Image fill sizes="(min-width: 896px) 864px, 100vw" preload src={project.image} alt={project.name} className="object-cover w-full h-full" />
            ) : (
              <span className="font-black text-5xl md:text-7xl uppercase opacity-20 transform -rotate-12">Preview</span>
            )}
          </div>

          {/* Title & Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-8 neo-border-b border-b-[3px] border-border-ink">
            <h1 className="text-4xl md:text-6xl font-black uppercase">{project.name}</h1>
            <div className="flex flex-wrap gap-4 w-full md:w-auto">
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none">
                <Button variant="primary" className="w-full">
                  <ExternalLink size={20} /> Live Site
                </Button>
              </Link>
              <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none">
                <Button variant="outline" className="w-full">
                  <FaGithub size={20} /> GitHub
                </Button>
              </Link>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2 space-y-6">
              <section>
                <h2 className="text-2xl font-black uppercase mb-4">Overview</h2>
                <p className="font-body text-lg leading-relaxed">{project.description}</p>
              </section>
              
              <section>
                <h2 className="text-2xl font-black uppercase mb-4">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="font-mono font-bold px-3 py-1 bg-paper neo-border">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>
            
            <div className="space-y-6">
              <Card className="bg-f0f3bd text-black">
                <h3 className="text-xl font-black uppercase mb-3">Key Challenges</h3>
                <p className="font-body text-sm leading-relaxed">{project.challenges}</p>
              </Card>
              
              <Card className="bg-accent-mint text-black">
                <h3 className="text-xl font-black uppercase mb-3">Future Improvements</h3>
                <p className="font-body text-sm leading-relaxed">{project.futureImprovements}</p>
              </Card>
            </div>
          </div>
          
        </div>
      </main>
      <Footer />
    </>
  );
}
