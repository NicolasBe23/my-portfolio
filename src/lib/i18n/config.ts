export const fallbackLanguage = "en" as const;
export const supportedLanguages = ["pt", "en"] as const;
export const languageCookieName = "preferred-language";
export const defaultNamespace = "translation";

export type Language = (typeof supportedLanguages)[number];

export function isLanguage(value: string | undefined): value is Language {
  return supportedLanguages.some((language) => language === value);
}

export function resolveLanguage(value: string | undefined): Language {
  return isLanguage(value) ? value : fallbackLanguage;
}

export function getI18nOptions(language: Language) {
  return {
    lng: language,
    fallbackLng: fallbackLanguage,
    supportedLngs: [...supportedLanguages],
    defaultNS: defaultNamespace,
    ns: [defaultNamespace],
    interpolation: { escapeValue: false },
    initImmediate: false,
  };
}
