"use client";

import React, { useState } from "react";

interface NeumorphicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  rounded?: "sm" | "default" | "md" | "lg" | "xl" | "full";
  isActive?: boolean;
}

export const NeumorphicButton: React.FC<NeumorphicButtonProps> = ({
  children,
  rounded = "xl",
  isActive = false,
  className = "",
  ...props
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const roundedMap = {
    sm: "rounded-[4px]",
    default: "rounded-[8px]",
    md: "rounded-[12px]",
    lg: "rounded-[16px]",
    xl: "rounded-[24px]",
    full: "rounded-full",
  };

  // Determine active state shadow class
  const isCurrentlyInset = isPressed || isActive;
  const shadowClass = isCurrentlyInset
    ? "shadow-[inset_9px_9px_16px_#dbd9dc,inset_-9px_-9px_16px_#ffffff] scale-[0.98]"
    : "neumorphic-outset hover:text-primary-container";

  return (
    <button
      className={`bg-surface font-bold text-primary transition-all duration-300 ${roundedMap[rounded]} ${shadowClass} ${className}`}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      {...props}
    >
      {children}
    </button>
  );
};
