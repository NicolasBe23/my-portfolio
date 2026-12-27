import AboutMe from "@/components/about/AboutMe";
import TechStack from "@/components/tech-stack/TechStack";

export default function Description() {
  return (
    <div className="flex w-full flex-col items-center gap-20">
      <AboutMe />
      <TechStack />
    </div>
  );
}
