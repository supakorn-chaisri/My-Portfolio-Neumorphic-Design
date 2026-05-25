"use client";

import React, { useEffect, useState } from "react";
import { NeumorphicButton } from "@/components/atoms";
import { LanguageSwitcher } from "../molecules/LanguageSwitcher";

interface NavbarProps {
  dict: Record<string, string>;
}

export const Navbar: React.FC<NavbarProps> = ({ dict }) => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "experience", "skills", "contact"];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "home", label: dict.home },
    { id: "projects", label: dict.projects },
    { id: "experience", label: dict.experience },
    { id: "skills", label: dict.skills },
    { id: "contact", label: dict.contact },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-10 py-4 bg-surface shadow-[9px_9px_16px_#dbd9dc,-9px_-9px_16px_#ffffff]">
      <div
        className="font-headline-md text-headline-md font-bold text-primary cursor-pointer"
        onClick={() => scrollTo("home")}
      >
        Portfolio.OS
      </div>

      <nav className="hidden md:flex items-center gap-4">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-4 py-2 transition-all duration-300 font-bold rounded-xl cursor-pointer ${
                isActive
                  ? "text-primary shadow-[inset_4px_4px_8px_#dbd9dc,inset_-4px_-4px_8px_#ffffff]"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="flex items-center">
        <NeumorphicButton
          onClick={() => scrollTo("contact")}
          className="px-6 py-2 mr-4 rounded-xl text-primary font-bold hover:text-primary-container transition-all duration-300"
        >
          {dict.hireMe}
        </NeumorphicButton>
        <LanguageSwitcher />
      </div>
    </header>
  );
};
