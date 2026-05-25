import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { TechBadge } from "../atoms/TechBadge";

interface ProjectData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tech: string[];
}

interface ProjectCardProps {
  project: ProjectData;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <NeumorphicCard
      rounded="xl"
      className="group overflow-hidden transition-transform duration-300 hover:-translate-y-2 flex flex-col h-full"
    >
      <div className="h-48 bg-surface-variant overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-[24px] font-semibold text-on-surface mb-2">
          {project.title}
        </h4>
        <p className="text-[16px] text-secondary mb-4 leading-relaxed flex-grow">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>
      </div>
    </NeumorphicCard>
  );
};
