"use client";

import { useTranslation } from "react-i18next";
import { experiences } from "@/constants/experience";

type ExperienceRecord = (typeof experiences)[number];

function ExperienceItem({ dateKey, companyKey, stack }: ExperienceRecord) {
  const { t } = useTranslation();

  return (
    <li className="relative pb-8 pl-7 last:pb-0 before:absolute before:bottom-0 before:left-[5px] before:top-3 before:w-px before:bg-emerald-200 before:content-[''] last:before:hidden">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0.5 size-3 rounded-full border-[3px] border-[#f7faf7] bg-emerald-700 ring-1 ring-emerald-200"
      />
      <article>
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
          {t(dateKey)}
        </span>
        <div className="mt-3">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors hover:text-emerald-800 motion-reduce:transition-none sm:text-xl">
            {t(`experience.companies.${companyKey}.name`)}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-slate-700 sm:text-base">
            {t(`experience.companies.${companyKey}.role`)}
          </p>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
          {t(`experience.companies.${companyKey}.description`)}
        </p>
        {stack.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              {t("experience.stack")}
            </p>
            <ul className="flex flex-wrap gap-2">
              {stack.map((technology) => (
                <li
                  key={technology}
                  className="max-w-full break-words rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs text-slate-600"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </li>
  );
}

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="experience-title"
      className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-10 text-slate-950 sm:px-8 sm:py-12 lg:px-10"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <header className="max-w-lg">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
            {t("experience.eyebrow")}
          </p>
          <h2
            id="experience-title"
            className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
          >
            {t("experience.title")}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            {t("experience.intro")}
          </p>
        </header>

        <ol aria-label={t("experience.title")} className="min-w-0">
          {experiences.map((experience) => (
            <ExperienceItem key={experience.companyKey} {...experience} />
          ))}
        </ol>
      </div>
    </section>
  );
}
