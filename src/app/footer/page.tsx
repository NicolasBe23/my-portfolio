"use client";

import { useTranslation } from "react-i18next";
import { footerSocialLinks } from "@/constants";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="flex w-full flex-col gap-4 rounded-2xl border border-emerald-950/10 bg-[#f7faf7] px-5 py-5 text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-7">
      <p className="text-xs sm:text-sm">
        {t("footer.copyright", { year })}
      </p>
      <nav aria-label={t("footer.socialLabel")} className="flex items-center gap-5">
        {footerSocialLinks.map(({ href, icon, tooltipKey }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(tooltipKey)}
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          >
            {icon}
            <span>{t(tooltipKey)}</span>
          </a>
        ))}
      </nav>
    </footer>
  );
}
