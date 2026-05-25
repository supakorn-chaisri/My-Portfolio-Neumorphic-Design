import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { TimelineItem } from "../molecules/TimelineItem";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  dict: Record<string, string>;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  experiences,
  dict,
}) => {
  return (
    <NeumorphicCard rounded="xl" className="p-8">
      <h2 className="text-[32px] font-semibold text-on-surface mb-8 flex items-center gap-4">
        <span
          className="material-symbols-outlined text-primary text-3xl icon-bloom"
          data-icon="work"
        >
          work
        </span>
        {dict.title}
      </h2>

      <div className="space-y-6 pt-2">
        {experiences.map((exp) => (
          <TimelineItem key={exp.id} experience={exp} />
        ))}
      </div>
    </NeumorphicCard>
  );
};
