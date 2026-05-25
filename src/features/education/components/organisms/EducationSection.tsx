import React from "react";
import { NeumorphicCard } from "@/components/atoms";

interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
}

interface EducationSectionProps {
  education: EducationItem[];
  dict: Record<string, string>;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  education,
  dict,
}) => {
  return (
    <NeumorphicCard rounded="xl" className="p-8">
      <h2 className="text-[24px] font-semibold text-on-surface mb-6 flex items-center gap-3">
        {dict.title}
      </h2>
      <div className="space-y-6">
        {education.map((item, index) => (
          <React.Fragment key={item.id}>
            {index > 0 && (
              <div className="h-[2px] w-full neumorphic-inset my-2"></div>
            )}
            <div>
              <h4 className="font-bold text-on-surface">{item.degree}</h4>
              <p className="text-secondary text-[14px]">{item.school}</p>
              <p className="text-outline text-[12px]">{item.period}</p>
            </div>
          </React.Fragment>
        ))}
      </div>
    </NeumorphicCard>
  );
};
