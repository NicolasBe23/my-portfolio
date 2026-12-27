"use client";

import { useState } from "react";
import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { getI18nOptions, type Language } from "@/lib/i18n/config";
import type { TranslationResources } from "@/lib/i18n/resources";

type I18nProviderProps = {
  children: React.ReactNode;
  language: Language;
  resources: TranslationResources;
};

export function I18nProvider({
  children,
  language,
  resources,
}: I18nProviderProps) {
  const [i18n] = useState(() => {
    const instance = createInstance();
    instance.use(initReactI18next);
    void instance.init({ ...getI18nOptions(language), resources });
    return instance;
  });

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
