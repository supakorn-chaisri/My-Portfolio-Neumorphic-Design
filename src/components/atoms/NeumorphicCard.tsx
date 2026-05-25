import React from "react";

interface NeumorphicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  variant?: "outset" | "inset";
  rounded?: "sm" | "default" | "md" | "lg" | "xl" | "full";
}

export const NeumorphicCard: React.FC<NeumorphicCardProps> = ({
  children,
  variant = "outset",
  rounded = "xl",
  className = "",
  ...props
}) => {
  const roundedMap = {
    sm: "rounded-[4px]",
    default: "rounded-[8px]",
    md: "rounded-[12px]",
    lg: "rounded-[16px]",
    xl: "rounded-[24px]",
    full: "rounded-full",
  };

  const shadowClass =
    variant === "inset" ? "neumorphic-inset" : "neumorphic-outset";

  return (
    <div
      className={`bg-surface transition-all duration-300 ${roundedMap[rounded]} ${shadowClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
