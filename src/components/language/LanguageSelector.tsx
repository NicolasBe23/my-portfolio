"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, Popover, PopoverContent, PopoverTrigger } from "@/components";
import { languageLabels } from "@/constants";
import {
  isLanguage,
  supportedLanguages,
  type Language,
} from "@/lib/i18n/config";
import { saveLanguagePreference } from "@/lib/i18n/browser";

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const [activeLanguage, setActiveLanguage] = React.useState<Language>(
    supportedLanguages[0]
  );
  const optionRefs = React.useRef<Record<Language, HTMLButtonElement | null>>({
    pt: null,
    en: null,
  });
  const selectedLanguage =
    supportedLanguages.find((language) => language === i18n.language) ?? "en";
  const currentLanguageLabel = isLanguage(i18n.language)
    ? languageLabels[i18n.language]
    : i18n.language;

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setActiveLanguage(supportedLanguages[0]);
    setOpen(nextOpen);
  };

  const handleLanguageChange = (language: Language) => {
    saveLanguagePreference(language);
    void i18n.changeLanguage(language);
    setOpen(false);
  };

  const focusLanguage = (language: Language) => {
    setActiveLanguage(language);
    optionRefs.current[language]?.focus();
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const activeIndex = supportedLanguages.indexOf(activeLanguage);
    let nextLanguage: Language | undefined;

    if (event.key === "ArrowDown") {
      nextLanguage = supportedLanguages[(activeIndex + 1) % supportedLanguages.length];
    } else if (event.key === "ArrowUp") {
      nextLanguage =
        supportedLanguages[
          (activeIndex - 1 + supportedLanguages.length) % supportedLanguages.length
        ];
    } else if (event.key === "Home") {
      nextLanguage = supportedLanguages[0];
    } else if (event.key === "End") {
      nextLanguage = supportedLanguages[supportedLanguages.length - 1];
    } else if (
      event.key.length === 1 &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      const search = event.key.toLocaleLowerCase();
      nextLanguage = supportedLanguages.find((language) =>
        languageLabels[language].toLocaleLowerCase().startsWith(search)
      );
    }

    if (nextLanguage) {
      event.preventDefault();
      focusLanguage(nextLanguage);
    }
  };

  if (!i18n.isInitialized) {
    return (
      <Button
        variant="outline"
        className="w-[140px] justify-between border-slate-300 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
        disabled
      >
        {currentLanguageLabel}
      </Button>
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="justify-between border-slate-300 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
        >
          {currentLanguageLabel}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[140px] border-slate-200 bg-white p-0 text-slate-900 shadow-lg"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          optionRefs.current[activeLanguage]?.focus();
        }}
      >
        <div
          role="menu"
          aria-label={i18n.language === "pt" ? "Selecionar idioma" : "Choose language"}
          className="p-1"
          onKeyDown={handleMenuKeyDown}
        >
          {supportedLanguages.map((language) => (
            <button
              ref={(element) => {
                optionRefs.current[language] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={language === selectedLanguage}
              tabIndex={language === activeLanguage ? 0 : -1}
              className={cn(
                "relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none",
                language === activeLanguage &&
                  "bg-emerald-50 text-emerald-900"
              )}
              key={language}
              onFocus={() => setActiveLanguage(language)}
              onPointerMove={() => focusLanguage(language)}
              onClick={() => handleLanguageChange(language)}
            >
              {languageLabels[language]}
              <Check
                aria-hidden="true"
                focusable="false"
                className={cn(
                  "ml-auto h-4 w-4",
                  language === selectedLanguage ? "opacity-100" : "opacity-0"
                )}
              />
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
