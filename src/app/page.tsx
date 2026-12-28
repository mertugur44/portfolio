import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  PROJECTS_HEADER,
} from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NewtonStoryScroll } from "@/components/ui/NewtonStoryScroll";
import { IntroSection } from "@/components/sections/IntroSection";
import { CareerTimelineSection } from "@/components/sections/CareerTimelineSection";
import { QuoteInterludeSection } from "@/components/sections/QuoteInterludeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <NewtonStoryScroll
          hero={HERO_CONTENT}
          about={ABOUT_CONTENT}
          projectsIntro={PROJECTS_HEADER}
        />
        <IntroSection />
        <CareerTimelineSection />
        <QuoteInterludeSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
