import AboutMe from "@/components/about/AboutMe";
import Hero from "@/components/hero/Hero";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import TechStack from "@/components/tech-stack/TechStack";
import ContactCta from "@/components/contact/ContactCta";
import Experience from "./experience/page";

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />
      <AboutMe />
      <TechStack />
      <Experience />
      <FeaturedProjects />
      <ContactCta />
    </div>
  );
}
