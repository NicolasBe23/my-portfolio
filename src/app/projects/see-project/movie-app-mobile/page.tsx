"use client";

import Image from "next/image";
import { Github } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProjectActionLink from "@/components/projects/ProjectActionLink";
import ProjectDetailLayout from "@/components/projects/ProjectDetailLayout";
import { projects } from "@/constants/projects";
import MovieAppCarousel from "./movie-carousel";

export default function MovieAppMobile() {
  const { t } = useTranslation();
  const project = projects.find((item) => item.id === "movie-app-mobile");
  if (!project) return null;
  const title = t(project.titleKey);

  return (
    <ProjectDetailLayout
      title={title}
      category={t(project.categoryKey)}
      description={t(project.descriptionKey)}
      technologies={project.technologies}
      technologiesLabel={t("projects.technologies")}
    >
      <MovieAppCarousel title={title} />
      <div className="flex flex-wrap gap-3">
        <ProjectActionLink
          href="https://github.com/NicolasBe23/movie-app-mobile"
          label="GitHub"
          icon={<Github aria-hidden="true" className="size-4" />}
        />
      </div>
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 text-center sm:p-6">
        <p className="max-w-md text-sm leading-6 text-slate-600">
          {t("projects.movie-app-mobile.download-expo-go")}
        </p>
        <Image
          src="/images/movie-app-qrcode.png"
          alt="QR Code do Movie App"
          width={200}
          height={200}
          className="rounded-xl border border-slate-200"
        />
      </div>
    </ProjectDetailLayout>
  );
}
