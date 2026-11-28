import { SeoHead } from '@/components/common/SeoHead';
import { MainLayout } from '@/components/layout/MainLayout';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { LatestBlogsSection } from '@/components/portfolio/LatestBlogsSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { TimelineSection } from '@/components/portfolio/TimelineSection';

export function HomePage() {
  return (
    <MainLayout>
      <SeoHead />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TimelineSection />
      <LatestBlogsSection />
      <ContactSection />
    </MainLayout>
  );
}
