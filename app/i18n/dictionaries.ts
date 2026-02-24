import { enEN } from "./en-EN";
import { srSR } from "./sr-SR";

export const dictionaries = {
  sr: srSR,
  en: enEN,
} as const;

export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = "sr";
