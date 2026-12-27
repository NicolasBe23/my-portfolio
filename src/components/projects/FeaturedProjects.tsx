"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { projects } from "@/constants/projects";

export default function FeaturedProjects() {
  const { t } = useTranslation();
  const featuredProjects = projects.flatMap((project) =>
    project.featured ? [{ ...project, featured: project.featured }] : []
  );

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-title"
      className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-10 text-slate-950 sm:px-8 sm:py-12 lg:px-10"
    >
      <header className="mb-8 max-w-2xl sm:mb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
          {t("projects.featuredEyebrow")}
        </p>
        <h2
          id="featured-projects-title"
          className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
        >
          {t("projects.featuredTitle")}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {t("projects.featuredDescription")}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03] transition-colors hover:border-emerald-200 motion-reduce:transition-none"
          >
            <Link
              href={project.route}
              aria-label={`${t("projects.see-project")}: ${t(project.titleKey)}`}
              className="relative block aspect-[2/1] overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700"
            >
              <Image
                src={project.featured.image}
                alt={t(project.titleKey)}
                fill
                sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) calc((100vw - 80px) / 2), (max-width: 1279px) calc((100vw - 128px) / 3), 360px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-xs font-medium text-emerald-900 shadow-sm">
                {t(project.categoryKey)}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                <Link
                  href={project.route}
                  className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  {t(project.titleKey)}
                </Link>
              </h3>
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
              <Link
                href={project.route}
                className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-950 motion-reduce:transition-none"
              >
                {t("projects.see-project")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 motion-reduce:transition-none"
        >
          {t("projects.viewMore")}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
