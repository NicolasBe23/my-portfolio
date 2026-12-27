"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-6 py-12 text-slate-950 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-emerald-800">
            <span className="size-2 rounded-full bg-emerald-600" />
            {t("hero.eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl"
          >
            Nicolas
            <br />
            Silva<span className="text-emerald-700">.</span>
          </h1>
          <p className="mt-5 text-xl font-medium tracking-tight text-emerald-800 sm:text-2xl">
            {t("hero.role")}
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {t("hero.intro")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              {t("hero.projects")}
              <ArrowDownRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              {t("hero.contact")}
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-float relative mx-auto aspect-square w-full max-w-[25rem]"
        >
          <div className="absolute inset-[8%] rounded-full bg-emerald-100" />
          <div className="absolute inset-[14%] rounded-full border border-emerald-800/20" />
          <div className="absolute left-[16%] top-[17%] size-[68%] rounded-full bg-gradient-to-br from-emerald-500 via-emerald-700 to-emerald-950 shadow-[0_30px_80px_-35px_rgba(4,120,87,0.65)]" />
          <div className="absolute left-[28%] top-[29%] flex size-[44%] items-center justify-center rounded-full border border-white/30 bg-white/10 text-5xl font-semibold tracking-[-0.08em] text-white/95 backdrop-blur-sm sm:text-6xl">
            NS
          </div>
          <div className="absolute bottom-[10%] right-[2%] w-[58%] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-emerald-950/10 backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[0.65rem] font-semibold tracking-[0.18em] text-slate-500">
                WEB DEVELOPER
              </span>
              <span className="size-2 rounded-full bg-emerald-500" />
            </div>
            <div className="space-y-2">
              <span className="block h-2 w-4/5 rounded-full bg-slate-200" />
              <span className="block h-2 w-3/5 rounded-full bg-slate-200" />
              <span className="block h-2 w-2/5 rounded-full bg-emerald-500/70" />
            </div>
          </div>
          <span className="absolute right-[13%] top-[12%] size-3 rounded-full bg-emerald-700 ring-8 ring-emerald-700/10" />
        </div>
      </div>
    </section>
  );
}
