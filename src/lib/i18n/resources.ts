import type { Resource } from "i18next";
import en from "./locales/en/translation.json";
import pt from "./locales/pt/translation.json";
import type { Language } from "./config";

export const translationResources = {
  en: { translation: en },
  pt: { translation: pt },
} satisfies Record<Language, Resource>;

export type TranslationResources = typeof translationResources;
