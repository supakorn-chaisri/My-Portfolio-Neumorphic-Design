import React from "react";
import { NeumorphicCard } from "@/components/atoms";

interface StatusChipProps {
  icon: string;
  label: string;
}

export const StatusChip: React.FC<StatusChipProps> = ({ icon, label }) => {
  return (
    <NeumorphicCard
      variant="inset"
      rounded="full"
      className="px-4 py-2 flex items-center gap-2"
    >
      <span
        className="material-symbols-outlined text-primary icon-bloom text-[20px]"
        data-icon={icon}
      >
        {icon}
      </span>
      <span className="text-[14px] font-medium tracking-wide text-on-surface-variant">
        {label}
      </span>
    </NeumorphicCard>
  );
};
