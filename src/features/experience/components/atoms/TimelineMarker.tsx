import React from "react";

export const TimelineMarker: React.FC = () => {
  return (
    <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-surface neumorphic-outset flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-primary"></div>
    </div>
  );
};
