"use client";

import { useTranslation } from "react-i18next";
import { Github } from "lucide-react";
import ProjectActionLink from "@/components/projects/ProjectActionLink";
import ProjectDetailLayout from "@/components/projects/ProjectDetailLayout";
import { projects } from "@/constants/projects";
import LawManagementCarousel from "./law-carousel";

export default function LawManagement() {
  const { t } = useTranslation();
  const project = projects.find((item) => item.id === "law-management");
  if (!project) return null;

  return (
    <ProjectDetailLayout
      title={t(project.titleKey)}
      category={t(project.categoryKey)}
      description={t(project.descriptionKey)}
      technologies={project.technologies}
      technologiesLabel={t("projects.technologies")}
    >
      <LawManagementCarousel title={t(project.titleKey)} />
      <div className="flex flex-wrap gap-3">
        <ProjectActionLink
          href="https://github.com/NicolasBe23/lawyer-project"
          label="GitHub"
          icon={<Github aria-hidden="true" className="size-4" />}
        />
      </div>
    </ProjectDetailLayout>
  );
}
