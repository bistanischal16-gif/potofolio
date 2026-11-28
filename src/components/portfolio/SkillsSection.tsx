import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { SkillIcon } from '@/components/common/SkillIcon';
import { useSiteData } from '@/context/SiteDataContext';
import { SkillItem } from '@/types';

const PREFERRED_CATEGORY_ORDER = ['Frontend', 'Programming', 'Tools'];

export function SkillsSection() {
  const { skills } = useSiteData();
  const prefersReduced = useReducedMotion();

  const grouped = useMemo(() => {
    const map = new Map<string, SkillItem[]>();
    for (const skill of skills) {
      const cat = skill.category || 'Other';
      const list = map.get(cat) ?? [];
      list.push(skill);
      map.set(cat, list);
    }

    return Array.from(map.entries()).sort(([a], [b]) => {
      const idxA = PREFERRED_CATEGORY_ORDER.indexOf(a);
      const idxB = PREFERRED_CATEGORY_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [skills]);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <SectionHeader
          eyebrow="Skills"
          title="Languages, frameworks & developer tooling."
          description="Core technologies I work with across frontend interfaces, programming fundamentals, and daily development workflows."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {grouped.map(([category, items], groupIdx) => (
            <div
              key={category}
              className="rounded-2xl border border-border-subtle bg-bg-secondary p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-accent-primary uppercase">
                  {category}
                </h3>
                <span className="font-mono text-xs text-text-muted">{items.length}</span>
              </div>

              <div className="grid gap-3">
                {items.map((skill, idx) => (
                  <motion.div
                    key={skill.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (groupIdx * 0.06) + (idx * 0.04) }}
                    whileHover={prefersReduced ? undefined : { x: 4 }}
                    className="group flex items-center gap-3.5 rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 transition-colors hover:border-accent-primary/40"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary transition-colors group-hover:bg-accent-primary/15">
                      <SkillIcon name={skill.iconName} className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-text-primary">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
