import React from "react";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/organisms";
import { NeumorphicCard } from "@/components/atoms";
import { TechBadge } from "@/features/project-gallery";
import { getDictionary } from "@/dictionaries/get-dictionary";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const portfolioData = await import(`@/data/portfolio.en.json`).then(m => m.default);
  
  const paths: { lang: string; slug: string }[] = [];
  ["en", "th"].forEach((lang) => {
    portfolioData.projects.forEach((project: any) => {
      paths.push({
        lang,
        slug: project.title.toLowerCase().replace(/\s+/g, "-"),
      });
    });
  });
  return paths;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { lang, slug } = resolvedParams;
  const dict = await getDictionary(lang as "en" | "th");
  
  // Dynamically import the correct data file based on language
  const portfolioData = await import(`@/data/portfolio.${lang}.json`).then(m => m.default).catch(() => import(`@/data/portfolio.en.json`).then(m => m.default));
  
  // Find project based on slug match
  const project = portfolioData.projects.find(
    (p: any) => p.title.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-surface font-sans text-primary">
      <Navbar dict={dict.navbar as any} />

      <main className="mt-[120px] mb-16 px-6 md:px-10 max-w-4xl mx-auto">
        <NeumorphicCard rounded="xl" className="p-8 space-y-6">
          <div className="h-64 md:h-96 bg-surface-variant overflow-hidden rounded-2xl neumorphic-inset">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-[36px] font-bold text-on-surface leading-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((t: string) => (
              <TechBadge key={t} label={t} />
            ))}
          </div>

          <div className="w-full h-[2px] neumorphic-inset my-4"></div>

          <h2 className="text-[20px] font-semibold text-on-surface">About the Project</h2>
          <p className="text-secondary leading-relaxed text-[16px]">
            {project.description}
          </p>

          <p className="text-on-surface-variant leading-relaxed">
            This project showcases detailed engineering metrics, soft UI styling layers, and custom responsive layouts 
            designed specifically to create tactile digital interaction patterns.
          </p>
        </NeumorphicCard>
      </main>

      <Footer />
    </div>
  );
}
