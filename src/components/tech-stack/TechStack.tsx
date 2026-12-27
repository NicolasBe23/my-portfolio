"use client";

import { useTranslation } from "react-i18next";
import { techStackGroups } from "@/constants";

export default function TechStack() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="toolkit-title"
      className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-10 text-slate-950 sm:px-8 sm:py-12 lg:px-10"
    >
      <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
          {t("toolkit.label")}
        </p>
        <h2
          id="toolkit-title"
          className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
        >
          {t("toolkit.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {t("toolkit.description")}
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {techStackGroups.map((group) => (
          <article
            key={group.id}
            aria-labelledby={`toolkit-category-${group.id}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.03] sm:p-6"
          >
            <h3
              id={`toolkit-category-${group.id}`}
              className="mb-4 text-base font-semibold tracking-tight text-slate-900"
            >
              {t(group.titleKey)}
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {group.technologies.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-transparent px-2.5 py-2 text-sm text-slate-600 transition-colors hover:border-emerald-100 hover:bg-emerald-50/70 hover:text-slate-900 motion-reduce:transition-none"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-[1.05rem] shrink-0 text-emerald-700"
                  />
                  <span className="truncate">{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
