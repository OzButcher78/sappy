"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Translations } from "./translations/types";
import en from "./translations/en";
import de from "./translations/de";

export type Locale = "en" | "de";

const translations: Record<Locale, Translations> = { en, de };

interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "en",
  t: en,
  setLocale: () => {},
});

// The language this tab is showing. Module level on purpose: every page
// mounts its own provider, and without this each page would start in English
// and switch a moment later. That flashes the wrong language and moves the
// layout after the browser has restored the scroll position on "back".
// It is null on the server and on the first client render, so both produce
// the same markup.
let knownLocale: Locale | null = null;

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(knownLocale ?? "en");

  // Read persisted language on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sappy-lang") as Locale | null;
      if (saved && (saved === "en" || saved === "de")) {
        knownLocale = saved;
        setLocaleState(saved);
      }
    } catch {
      // localStorage unavailable — keep default
    }
  }, []);

  // Keep <html lang> in step with the language shown (the layout says "en").
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    knownLocale = l;
    setLocaleState(l);
    try {
      localStorage.setItem("sappy-lang", l);
    } catch {
      // ignore
    }
  }, []);

  return (
    <I18nContext.Provider
      value={{ locale, t: translations[locale], setLocale }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
