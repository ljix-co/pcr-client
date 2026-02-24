"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultLocale, dictionaries, type Locale } from "./dictionaries";

type TranslationContextValue = {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  t: (key: string) => string;
};

const TranslationContext = createContext<TranslationContextValue | undefined>(
  undefined,
);

function getFromDictionary(locale: Locale, key: string) {
  const dictionary = dictionaries[locale] as Record<string, unknown>;
  if (key in dictionary) {
    const directValue = dictionary[key];
    return typeof directValue === "string" ? directValue : key;
  }

  const path = key.split(".");
  let value: unknown = dictionary;

  for (const part of path) {
    if (typeof value !== "object" || value === null || !(part in value)) {
      return key;
    }
    value = (value as Record<string, unknown>)[part];
  }

  return typeof value === "string" ? value : key;
}

function detectBrowserLocale(): Locale {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const stored = window.localStorage.getItem("locale");
  if (stored === "sr" || stored === "en") {
    return stored;
  }

  const browserLocale = window.navigator.language.toLowerCase();
  return browserLocale.startsWith("sr") ? "sr" : "en";
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => detectBrowserLocale());

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("locale", nextLocale);
    }
  }, []);

  const t = useCallback(
    (key: string) => getFromDictionary(locale, key),
    [locale],
  );

  const contextValue = useMemo(
    () => ({
      locale,
      setLocale,
      t,
    }),
    [locale, setLocale, t],
  );

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }
  return ctx;
}
