"use client";

import { useTranslation } from "react-i18next";
import { aboutCompetencies } from "@/constants";

export default function AboutMe() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="about-title"
      className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-10 text-slate-950 sm:px-8 sm:py-12 lg:px-10"
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_1px_minmax(0,0.95fr)] lg:gap-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
            {t("about.eyebrow")}
          </p>
          <h2
            id="about-title"
            className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
          >
            {t("about.title")}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
            <div className="rounded-r-xl border-l-2 border-emerald-600 bg-white/70 py-3 pl-4 pr-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                {t("about.educationLabel")}
              </p>
              <p className="text-slate-700">{t("description.education.part1")}</p>
            </div>
            <p>{t("about.experience")}</p>
            <p>{t("description.education.part2")}</p>
            <p className="text-sm text-slate-500">
              {t("description.education.part3")}
            </p>
          </div>
        </div>

        <div
          role="separator"
          aria-orientation="vertical"
          className="hidden h-full min-h-96 bg-emerald-950/10 lg:block"
        />

        <div className="space-y-3">
          {aboutCompetencies.map(({ id, titleKey, descriptionKey, icon: Icon }) => (
            <article
              key={id}
              className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white motion-reduce:transform-none motion-reduce:transition-none sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="pt-0.5">
                <h3 className="text-base font-semibold tracking-tight text-slate-900">
                  {t(titleKey)}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {t(descriptionKey)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
