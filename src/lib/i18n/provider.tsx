"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  AVAILABLE_LOCALES,
  LOCALE_META,
  type Locale,
} from "@/lib/i18n/translations";
import { t as translate } from "@/lib/i18n/translations";

const STORAGE_KEY = "agriskills-locale";
const DEFAULT_LOCALE: Locale = "en";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
  availableLocales: Locale[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && AVAILABLE_LOCALES.includes(stored as Locale)) {
      return stored as Locale;
    }
    // Auto-detect from browser language
    const browserLang = navigator.language.split("-")[0];
    if (AVAILABLE_LOCALES.includes(browserLang as Locale)) {
      return browserLang as Locale;
    }
  } catch {
    // SSR or storage unavailable
  }
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read persisted locale after mount (hydration-safe)
    setLocaleState(getInitialLocale());
    setMounted(true);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // ignore
    }
    // Update html lang and dir attributes
    document.documentElement.lang = newLocale;
    document.documentElement.dir = LOCALE_META[newLocale].dir;
  }, []);

  // Sync html attributes on locale change
  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = locale;
      document.documentElement.dir = LOCALE_META[locale].dir;
    }
  }, [locale, mounted]);

  const tFn = useCallback(
    (key: string) => translate(locale, key),
    [locale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: tFn,
      dir: LOCALE_META[locale].dir,
      availableLocales: AVAILABLE_LOCALES,
    }),
    [locale, setLocale, tFn],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Hook to access i18n context */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Graceful fallback if used outside provider
    return {
      locale: "en",
      setLocale: () => {},
      t: (key: string) => translate("en", key),
      dir: "ltr",
      availableLocales: AVAILABLE_LOCALES,
    };
  }
  return ctx;
}

/** Shorthand hook for just the translation function */
export function useTranslation() {
  const { t, locale } = useI18n();
  return { t, locale };
}
