"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface LanguageSwitcherProps {
  currentLocale: string;
}

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "id", name: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
];

export default function LanguageSwitcher({
  currentLocale,
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const currentLanguage = languages.find((lang) => lang.code === currentLocale);

  const handleLanguageChange = (code: string) => {
    if (code !== currentLocale) {
      // Replace the locale in the URL
      const newPathname = pathname.replace(`/${currentLocale}`, `/${code}`);
      router.push(newPathname || `/${code}`);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block">
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 border-2 border-neon-cyan text-neon-cyan rounded hover:shadow-neon-cyan transition-all duration-300 text-sm md:text-base"
      >
        <span>{currentLanguage?.flag}</span>
        <span className="hidden sm:inline text-sm">{currentLanguage?.name.split(" ")[0]}</span>
        <span className="text-xs">▼</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-40 md:w-48 bg-cyber-gray border-2 border-neon-cyan rounded shadow-neon-cyan z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full text-left px-4 py-2 md:py-3 flex items-center gap-3 transition-all text-sm md:text-base ${
                lang.code === currentLocale
                  ? "bg-neon-cyan bg-opacity-20 text-neon-cyan border-l-2 border-neon-cyan"
                  : "text-white hover:bg-cyber-gray hover:bg-opacity-50"
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
              {lang.code === currentLocale && <span className="ml-auto">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
