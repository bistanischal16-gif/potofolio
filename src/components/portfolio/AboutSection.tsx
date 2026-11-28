import { Compass, GraduationCap, Sparkles } from 'lucide-react';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { useSiteData } from '@/context/SiteDataContext';

export function AboutSection() {
  const { profile } = useSiteData();

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <SectionHeader
          eyebrow="About"
          title="Building foundations in software engineering & modern web development."
          description={profile.introduction}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-text-primary">Biography</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                {profile.biography}
              </p>

              <h3 className="mt-7 text-lg font-semibold text-text-primary">Development Journey</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                {profile.developmentJourney}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-text-primary">
                <Compass className="h-4 w-4 text-accent-primary" />
                <span>Currently Exploring</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                {profile.currentlyExploring}
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-text-primary">
                <Sparkles className="h-4 w-4 text-accent-secondary" />
                <span>Main Interests</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-text-primary">
                <GraduationCap className="h-4 w-4 text-accent-primary" />
                <span>Education & Focus</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                {profile.professionalTitle} based in {profile.location}. Focused on turning practical ideas into functional web applications.
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
