import { BookOpen, Layers3, Lightbulb } from "lucide-react";

export const aboutCompetencies = [
  {
    id: "full-stack",
    titleKey: "about.competencies.fullStack.title",
    descriptionKey: "about.competencies.fullStack.description",
    icon: Layers3,
  },
  {
    id: "problem-solving",
    titleKey: "about.competencies.problemSolving.title",
    descriptionKey: "about.competencies.problemSolving.description",
    icon: Lightbulb,
  },
  {
    id: "continuous-learning",
    titleKey: "about.competencies.continuousLearning.title",
    descriptionKey: "about.competencies.continuousLearning.description",
    icon: BookOpen,
  },
] as const;
