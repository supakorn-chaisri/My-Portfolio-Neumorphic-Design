import React from "react";
import { NeumorphicCard } from "@/components/atoms";

interface TechBadgeProps {
  label: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ label }) => {
  return (
    <NeumorphicCard
      variant="inset"
      rounded="default"
      className="px-3 py-1 text-[12px] font-bold text-primary"
    >
      {label}
    </NeumorphicCard>
  );
};
