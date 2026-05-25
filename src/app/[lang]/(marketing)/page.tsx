import React, { Suspense } from "react";
import { Navbar, Footer } from "@/components/organisms";
import { HeroProfile } from "@/features/profile";
import { ProjectGallery } from "@/features/project-gallery";
import { ExperienceTimeline } from "@/features/experience";
import { SkillsSection } from "@/features/skills";
import { EducationSection } from "@/features/education";
import { AddressSection } from "@/features/addresses";
import { getDictionary } from "@/dictionaries/get-dictionary";

export default async function MarketingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "th");
  
  // Dynamically import the correct data file based on language
  const portfolioData = await import(`@/data/portfolio.${lang}.json`).then(m => m.default).catch(() => import(`@/data/portfolio.en.json`).then(m => m.default));

  const { profile, experiences, projects, skills, education, addresses } = portfolioData;

  return (
    <div className="min-h-screen bg-surface font-sans text-primary">
      <Navbar dict={dict.navbar as any} />

      <main className="mt-[120px] mb-16 px-6 md:px-10 max-w-7xl mx-auto space-y-16">
        {/* Scroll Anchors with Feature context sections */}
        <div id="home">
          <HeroProfile profile={profile} dict={dict.hero as any} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-12">
            <div id="experience">
              <ExperienceTimeline experiences={experiences} dict={dict.experience as any} />
            </div>

            <div id="projects">
              <ProjectGallery projects={projects} dict={dict.projectGallery as any} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div id="skills">
              <SkillsSection skills={skills} dict={dict.skills as any} />
            </div>
            <div id="education">
              <EducationSection education={education} dict={dict.education as any} />
            </div>
            <div id="contact">
              <AddressSection addresses={addresses} dict={dict.address as any} />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
