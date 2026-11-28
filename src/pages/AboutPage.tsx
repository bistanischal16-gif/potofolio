import { SeoHead } from '@/components/common/SeoHead';
import { MainLayout } from '@/components/layout/MainLayout';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { TimelineSection } from '@/components/portfolio/TimelineSection';

export function AboutPage() {
  return (
    <MainLayout>
      <SeoHead
        title="About"
        description="Learn more about Nischal Bist, an IT Student & Aspiring Full-Stack Developer from Nepal."
      />
      <div className="pt-6">
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
      </div>
    </MainLayout>
  );
}
