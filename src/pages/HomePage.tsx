import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { LeetCodeSection } from '@/components/sections/LeetCodeSection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { PublicationsSection } from '@/components/sections/PublicationsSection';
import { OpenSourceSection } from '@/components/sections/OpenSourceSection';
import { SummitSection } from '@/components/sections/SummitSection';
import { MediaSection } from '@/components/sections/MediaSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <main id="main">
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ExperienceSection />
      {/* Projects section = flagship final-year project (Autonomous Beehives) first,
          then the 15 engineering projects — all under one #projects section. */}
      <ProjectsSection />
      <CredentialsSection />
      <AchievementsSection />
      <PublicationsSection />
      {/* Extracurricular cluster: LeetCode → Open-Source Contributions → AI Impact Summit. */}
      <LeetCodeSection />
      <OpenSourceSection />
      <SummitSection />
      <MediaSection />
      <ContactSection />
    </main>
  );
}
