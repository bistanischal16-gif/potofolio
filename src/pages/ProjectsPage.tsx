import { FolderGit2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionHeader } from '@/components/common/SectionReveal';
import { EmptyState } from '@/components/common/StateFeedback';
import { SeoHead } from '@/components/common/SeoHead';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProjectCard } from '@/components/portfolio/ProjectsSection';
import { useSiteData } from '@/context/SiteDataContext';

export function ProjectsPage() {
  const { projects } = useSiteData();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const searchMatch =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term) ||
        p.technologies.some((t) => t.toLowerCase().includes(term));
      return catMatch && searchMatch;
    });
  }, [projects, category, search]);

  return (
    <MainLayout>
      <SeoHead
        title="Projects"
        description="Explore web development and software engineering projects built by Nischal Bist."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="All projects & concepts."
          description="A collection of web applications and concepts crafted while exploring full-stack development."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-accent-primary text-slate-950'
                    : 'border border-border-subtle bg-bg-secondary text-text-muted hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-border-subtle bg-bg-secondary py-2 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent-primary focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={FolderGit2}
            title="No matching projects"
            description="Try clearing the search query or selecting another category."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
