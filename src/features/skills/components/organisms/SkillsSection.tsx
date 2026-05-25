import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { SkillBadge } from "../atoms/SkillBadge";

interface SkillsData {
  frontend: string[];
  backend: string[];
  design: string[];
  tools: string[];
}

interface SkillsSectionProps {
  skills: SkillsData;
  dict: Record<string, string>;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, dict }) => {
  return (
    <NeumorphicCard rounded="xl" className="p-8 h-full">
      <h2 className="text-[24px] font-semibold text-on-surface mb-6">{dict.title}</h2>
      <div className="space-y-6">
        {/* Frontend Category */}
        <div>
          <p className="text-[14px] font-medium text-outline uppercase tracking-widest mb-3">
            {dict.frontend}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.frontend.map((s) => (
              <SkillBadge key={s} label={s} textColorClass="text-primary" />
            ))}
          </div>
        </div>

        {/* Backend Category */}
        <div>
          <p className="text-[14px] font-medium text-outline uppercase tracking-widest mb-3">
            {dict.backend}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.backend.map((s) => (
              <SkillBadge key={s} label={s} textColorClass="text-primary" />
            ))}
          </div>
        </div>

        {/* Design Category */}
        <div>
          <p className="text-[14px] font-medium text-outline uppercase tracking-widest mb-3">
            {dict.design}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.design.map((s) => (
              <SkillBadge key={s} label={s} textColorClass="text-primary" />
            ))}
          </div>
        </div>
        {/* Tools Category */}
        <div>
          <p className="text-[14px] font-medium text-outline uppercase tracking-widest mb-3">
            {dict.tools}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.tools.map((s) => (
              <SkillBadge key={s} label={s} textColorClass="text-primary" />
            ))}
          </div>
        </div>
      </div>
    </NeumorphicCard>
  );
};
