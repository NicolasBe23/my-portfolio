"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ContactCta() {
  const { t } = useTranslation();

  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-title"
      className="relative isolate flex w-full flex-col gap-6 overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-[#edf5ef] px-6 py-8 text-slate-950 sm:px-9 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-12"
    >
      <div className="relative z-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
          {t("contact.eyebrow")}
        </p>
        <h2
          id="contact-cta-title"
          className="mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
        >
          {t("contact.title")}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {t("contact.description")}
        </p>
      </div>

      <Link
        href="/message"
        className="relative z-10 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 lg:self-center"
      >
        {t("contact.button")}
        <ArrowUpRight aria-hidden="true" size={17} />
      </Link>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-10 size-56 rounded-full border border-emerald-700/15 sm:size-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 size-64 rounded-full border border-emerald-700/10 sm:size-80"
      />
    </section>
  );
}
