"use client";

import React, { useState } from "react";
import { NeumorphicButton } from "@/components/atoms";
import { ProjectCard } from "../molecules/ProjectCard";

interface ProjectData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tech: string[];
}

interface ProjectFilterTabProps {
  projects: ProjectData[];
  dict: Record<string, string>;
}

export const ProjectFilterTab: React.FC<ProjectFilterTabProps> = ({ projects, dict }) => {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Extract all unique technologies
  const allTechs = Array.from(
    new Set(projects.flatMap((p) => p.tech.map((t) => t.toUpperCase())))
  );

  const filteredProjects = selectedTech
    ? projects.filter((p) => p.tech.some((t) => t.toUpperCase() === selectedTech))
    : projects;

  return (
    <div className="space-y-6">
      {/* Horizontal Tabs List */}
      <div className="flex flex-wrap gap-3 pb-2">
        <NeumorphicButton
          isActive={selectedTech === null}
          onClick={() => setSelectedTech(null)}
          className="px-4 py-2 font-semibold text-[14px]"
        >
          {dict.allProjects}
        </NeumorphicButton>
        {allTechs.map((tech) => (
          <NeumorphicButton
            key={tech}
            isActive={selectedTech === tech}
            onClick={() => setSelectedTech(tech)}
            className="px-4 py-2 font-semibold text-[14px]"
          >
            {tech}
          </NeumorphicButton>
        ))}
      </div>

      {/* Grid Displaying Filtered Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
