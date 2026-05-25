import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center gap-6 mt-16 pb-16">
      <div className="w-full h-[2px] max-w-7xl mx-auto neumorphic-inset"></div>
      <p className="text-secondary mt-4">
        © 2026 Personal Portfolio with Neumorphic Design. Crafted with Google
        Stitch and combining ai-assisted coding ui generation in
        Antigravity.{" "}
      </p>
    </footer>
  );
};
