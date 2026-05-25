"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LanguageSwitcher() {
  const pathname = usePathname();
  
  if (!pathname) return null;

  const segments = pathname.split("/");
  const currentLang = segments[1] === "th" || segments[1] === "en" ? segments[1] : "en";
  
  const getPath = (targetLang: string) => {
    if (currentLang === targetLang) return pathname;
    const newSegments = [...segments];
    newSegments[1] = targetLang;
    return newSegments.join("/") || "/";
  };

  return (
    <div className="inline-flex items-center p-1 rounded-full neumorphic-inset bg-surface">
      <Link
        href={getPath("th")}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
          currentLang === "th"
            ? "neumorphic-outset text-primary"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        TH
      </Link>
      <Link
        href={getPath("en")}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
          currentLang === "en"
            ? "neumorphic-outset text-primary"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        EN
      </Link>
    </div>
  );
}
