import HeroSection      from "@/components/chaos/HeroSection";
import AboutSection     from "@/components/chaos/AboutSection";
import ProjectsSection  from "@/components/chaos/ProjectsSection";
import ExperienceSection from "@/components/chaos/ExperienceSection";
import SkillsSection    from "@/components/chaos/SkillsSection";
import ContactSection   from "@/components/chaos/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
