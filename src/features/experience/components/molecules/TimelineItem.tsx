import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { TimelineMarker } from "../atoms/TimelineMarker";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

interface TimelineItemProps {
  experience: ExperienceItem;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ experience }) => {
  return (
    <div className="relative pl-8 border-l-2 border-surface-variant pb-8 last:pb-0">
      <TimelineMarker />
      <div className="flex flex-col md:flex-row md:justify-between mb-2 gap-2">
        <h3 className="text-[24px] font-semibold text-primary">
          {experience.role}
        </h3>
        <NeumorphicCard
          variant="inset"
          rounded="full"
          className="text-[14px] font-medium text-outline px-3 py-1 h-fit w-fit"
        >
          {experience.period}
        </NeumorphicCard>
      </div>
      <p className="text-[18px] font-bold text-on-surface mb-3">
        {experience.company}
      </p>
      <div className="text-secondary leading-relaxed">
        {experience.description.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
};
