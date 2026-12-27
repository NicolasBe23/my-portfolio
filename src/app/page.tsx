import AboutMe from "@/components/about/AboutMe";
import Hero from "@/components/hero/Hero";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import TechStack from "@/components/tech-stack/TechStack";
import Experience from "./experience/page";
import Message from "./message/page";

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <AboutMe />
      <TechStack />
      <Experience />
      <FeaturedProjects />
      <div id="contact">
        <Message />
      </div>
    </div>
  );
}
