"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { projects } from "@/constants/projects";

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-10 text-slate-950 sm:px-8 sm:py-12 lg:px-10">
      <header className="mb-10">
        <p className="text-sm font-semibold tracking-[0.2em] text-emerald-800">
          {t("projects.featuredEyebrow")}
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("projects.title")}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {t("projects.featuredDescription")}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-emerald-200"
          >
            <Link
              href={project.route}
              className="relative block aspect-[16/9] overflow-hidden bg-slate-50"
            >
              {project.id === "movie-app-mobile" ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-50 via-slate-100 to-emerald-100 p-3">
                  <div className="relative h-[94%] aspect-[9/19] overflow-hidden rounded-[1.5rem] border-[5px] border-slate-900 bg-slate-950 p-[2px] shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-white">
                      <Image
                        src={project.image}
                        alt={t(project.titleKey)}
                        fill
                        sizes="120px"
                        className="object-contain"
                      />
                    </div>

                    <div className="absolute left-1/2 top-1 h-2 w-8 -translate-x-1/2 rounded-full bg-slate-950" />
                  </div>
                </div>
              ) : (
                <Image
                  src={project.image}
                  alt={t(project.titleKey)}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) 50vw, 33vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              )}

              <span className="absolute bottom-3 left-3 rounded-full border border-white bg-white/95 px-3 py-1 text-xs font-medium text-emerald-900 shadow-sm">
                {t(project.categoryKey)}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                {t(project.titleKey)}
              </h2>

              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                {t(project.descriptionKey)}
              </p>

              <ul
                aria-label={t("projects.technologies")}
                className="mt-4 flex flex-wrap gap-2"
              >
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              {project.status === "development" && (
                <span className="mt-3 w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                  {t("projects.movie-app-mobile.development")}
                </span>
              )}

              <Link
                href={project.route}
                className="mt-auto inline-flex w-fit items-center gap-1 pt-6 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
              >
                {t("projects.see-project")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
