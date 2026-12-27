"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageSelector } from "@/components";
import { useTranslation } from "react-i18next";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { headerSocialLinks, navigationLinks } from "@/constants";

export default function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-3 z-50 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur md:px-6">
      <div className="flex min-h-11 items-center justify-between gap-3">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          aria-label={t("navigation.home")}
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold tracking-tight text-white transition-transform duration-200 group-hover:-rotate-3">
            NS
          </span>
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            Nicolas Silva
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-5">
          <nav
            id="primary-navigation"
            aria-label={t("navigation.label")}
            onKeyDown={(event) => {
              if (menuOpen && event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }
            }}
            className={`${
              menuOpen
                ? "absolute left-0 right-0 top-[calc(100%+0.65rem)] flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/10"
                : "hidden"
            } md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          >
            {navigationLinks.map(({ href, labelKey, external }) => (
              <Link
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 md:px-0 md:py-1 md:hover:bg-transparent"
              >
                {t(labelKey)}
              </Link>
            ))}

            <div className="flex items-center gap-1 border-t border-slate-100 px-2 pt-2 md:border-0 md:px-0 md:pt-0">
              {headerSocialLinks.map((item) => (
                <TooltipProvider key={item.href} delayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t(item.tooltipKey)}
                        onClick={() => setMenuOpen(false)}
                        className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        {item.icon}
                      </a>
                    </TooltipTrigger>
                    <TooltipContent className="p-1 text-sm">
                      <p>{t(item.tooltipKey)}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </div>
          </nav>

          <LanguageSelector />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={t(menuOpen ? "navigation.closeMenu" : "navigation.openMenu")}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
