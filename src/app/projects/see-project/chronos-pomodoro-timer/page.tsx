"use client";

import Image from "next/image";
import { Github, TvMinimalPlay } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProjectActionLink from "@/components/projects/ProjectActionLink";
import ProjectDetailLayout from "@/components/projects/ProjectDetailLayout";
import { projects } from "@/constants/projects";

export default function ChronosPomodoroTimer() {
  const { t } = useTranslation();
  const project = projects.find((item) => item.id === "chronos-pomodoro-timer");
  if (!project) return null;

  return (
    <ProjectDetailLayout
      title={t(project.titleKey)}
      category={t(project.categoryKey)}
      description={t(project.descriptionKey)}
      technologies={project.technologies}
      technologiesLabel={t("projects.technologies")}
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <Image
          src="/images/chronos-pomodoro-timer.png"
          alt={t(project.titleKey)}
          width={1897}
          height={867}
          sizes="(max-width: 639px) calc(100vw - 72px), (max-width: 1023px) calc(100vw - 112px), (max-width: 1519px) calc(100vw - 160px), 1360px"
          className="block h-auto w-full object-contain"
          preload
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <ProjectActionLink
          href="https://github.com/NicolasBe23/chronos-pomodoro"
          label="GitHub"
          icon={<Github aria-hidden="true" className="size-4" />}
        />
        <ProjectActionLink
          href="https://chronos-pomodoro-timer.netlify.app"
          label="Live Demo"
          icon={<TvMinimalPlay aria-hidden="true" className="size-4" />}
        />
      </div>
    </ProjectDetailLayout>
  );
}
