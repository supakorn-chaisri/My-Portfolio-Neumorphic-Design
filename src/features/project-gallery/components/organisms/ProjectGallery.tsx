import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { ProjectFilterTab } from "./ProjectFilterTab";

interface ProjectData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tech: string[];
}

interface ProjectGalleryProps {
  projects: ProjectData[];
  dict: Record<string, string>;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ projects, dict }) => {
  return (
    <NeumorphicCard rounded="xl" className="p-8">
      <h2 className="text-[32px] font-semibold text-on-surface mb-8 flex items-center gap-4">
        <span
          className="material-symbols-outlined text-primary text-3xl icon-bloom"
          data-icon="rocket_launch"
        >
          rocket_launch
        </span>
        {dict.title}
      </h2>
      <ProjectFilterTab projects={projects} dict={dict} />
    </NeumorphicCard>
  );
};
