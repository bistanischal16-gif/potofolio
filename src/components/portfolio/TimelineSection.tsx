import { Briefcase, GraduationCap } from 'lucide-react';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { useSiteData } from '@/context/SiteDataContext';

export function TimelineSection() {
  const { profile, settings } = useSiteData();

  if (!settings.showTimelineSection || profile.timeline.length === 0) {
    return null;
  }

  return (
    <section id="timeline" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <SectionHeader
          eyebrow="Experience & Education"
          title="Learning milestones & academic focus."
          description="Entries can be updated or expanded directly from Profile Settings in the Admin Dashboard."
        />

        <div className="relative space-y-6 border-l border-border-subtle pl-6 sm:pl-8">
          {profile.timeline.map((item) => {
            const isEdu = item.type === 'education';
            return (
              <div key={item.id} className="relative">
                <span className="absolute -left-[33px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-accent-primary/50 bg-bg-primary text-accent-primary sm:-left-[41px]">
                  {isEdu ? (
                    <GraduationCap className="h-3 w-3" />
                  ) : (
                    <Briefcase className="h-3 w-3" />
                  )}
                </span>

                <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-primary uppercase">
                        {item.type}
                      </span>
                      {item.isPlaceholder && (
                        <span className="rounded-md border border-border-subtle px-2 py-0.5 font-mono text-[11px] text-text-muted">
                          Editable placeholder
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-text-muted">{item.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-accent-secondary">{item.organization}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
