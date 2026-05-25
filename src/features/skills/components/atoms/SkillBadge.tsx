import React from "react";
import { NeumorphicCard } from "@/components/atoms";

interface SkillBadgeProps {
  label: string;
  textColorClass?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({
  label,
  textColorClass = "text-primary",
}) => {
  return (
    <NeumorphicCard
      rounded="xl"
      className={`px-4 py-2 font-bold ${textColorClass} shadow-[9px_9px_16px_#dbd9dc,-9px_-9px_16px_#ffffff]`}
    >
      {label}
    </NeumorphicCard>
  );
};
