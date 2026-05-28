"use client";

import { useState } from "react";
import { ProjectItem } from "@/components/portfolio-data";
import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { EducationSection } from "@/components/sections/education";
import { AchievementsSection } from "@/components/sections/achievements";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { ProjectModal } from "@/components/ui/project-modal";

export function PortfolioPage() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", color: "var(--text-primary)" }}>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onOpenProject={setActiveProject} />
        <SkillsSection />
        <EducationSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}

