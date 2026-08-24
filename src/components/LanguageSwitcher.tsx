"use client";

import { useI18n } from "@/lib/i18n/provider";
import { LOCALE_META, AVAILABLE_LOCALES, type Locale } from "@/lib/i18n/translations";
import { Globe, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const currentMeta = LOCALE_META[locale];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
        title="Change language"
        aria-label="Change language"
      >
        <Globe className="size-4" />
        <span className="hidden text-xs sm:inline">{currentMeta.flag}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-[60] mt-2 w-52 rounded-2xl border border-border/30 bg-card p-2 shadow-xl shadow-black/[0.08] animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="mb-1.5 px-3 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Language
          </div>
          {AVAILABLE_LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const isActive = loc === locale;
            return (
              <button
                key={loc}
                onClick={() => {
                  setLocale(loc);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-all ${
                  isActive
                    ? "bg-agri-green/10 font-medium text-agri-green"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <span className="text-base">{meta.flag}</span>
                <span className="flex-1 text-left">{meta.label}</span>
                {isActive && <Check className="size-3.5 text-agri-green" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
