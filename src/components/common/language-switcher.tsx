"use client";

import React, { useState, useEffect, useRef } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { SUPPORTED_LANGUAGES, SupportedLanguage } from "@/lib/multilingual";

interface LanguageSwitcherProps {
  currentLanguage?: SupportedLanguage;
  onLanguageChange?: (lang: SupportedLanguage) => void;
  className?: string;
}

export function LanguageSwitcher({
  currentLanguage = "en",
  onLanguageChange,
  className = "",
}: LanguageSwitcherProps) {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>(currentLanguage);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check saved language preference from localStorage
    const saved = localStorage.getItem("vastuu_lang") as SupportedLanguage;
    if (saved && SUPPORTED_LANGUAGES[saved]) {
      setSelectedLang(saved);
      onLanguageChange?.(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (lang: SupportedLanguage) => {
    setSelectedLang(lang);
    localStorage.setItem("vastuu_lang", lang);
    onLanguageChange?.(lang);
    setIsOpen(false);

    // Dispatch global custom event for any listening component
    window.dispatchEvent(new CustomEvent("vastuu_language_change", { detail: { lang } }));
  };

  const currentMeta = SUPPORTED_LANGUAGES[selectedLang] || SUPPORTED_LANGUAGES.en;

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-950 active:scale-95 transition-all"
        aria-label="Select Language"
      >
        <Globe className="h-3.5 w-3.5 text-indigo-600" />
        <span className="font-bold text-[11px]">{currentMeta.nativeName}</span>
        <ChevronDown className="h-3 w-3 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5 z-50">
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
            Indian Languages (22 Official)
          </div>
          <div className="space-y-0.5">
            {Object.values(SUPPORTED_LANGUAGES).map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => handleSelect(item.code)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors text-left ${
                  selectedLang === item.code
                    ? "bg-indigo-50 text-indigo-700 font-bold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{item.flag}</span>
                  <div>
                    <span className="block font-semibold">{item.nativeName}</span>
                    <span className="block text-[10px] text-slate-400 font-normal">{item.name}</span>
                  </div>
                </div>
                {selectedLang === item.code && <Check className="h-3.5 w-3.5 text-indigo-600" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
