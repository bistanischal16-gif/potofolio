import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, Github } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { EmptyState } from '@/components/common/StateFeedback';
import { useSiteData } from '@/context/SiteDataContext';
import { ProjectItem } from '@/types';

export function ProjectCard({ project }: { project: ProjectItem }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary transition-colors hover:border-accent-primary/40"
    >
      <Link to={`/projects/${project.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-bg-primary">
        {project.coverImageUrl ? (
          <img
            src={project.coverImageUrl}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-bg-secondary via-bg-primary to-bg-tertiary p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-accent-primary">
                {project.category}
              </span>
              <FolderGit2 className="h-5 w-5 text-text-muted/60" />
            </div>
            <div>
              <p className="font-mono text-xs text-text-muted">project/</p>
              <p className="mt-1 text-xl font-bold tracking-tight text-text-primary">
                {project.title}
              </p>
            </div>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-accent-primary">{project.category}</span>
          {project.featured && (
            <span className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-2.5 py-0.5 text-[11px] font-medium text-accent-secondary">
              Featured
            </span>
          )}
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-2 block">
          <h3 className="text-xl font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors hover:text-accent-primary"
          >
            <span>Project Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-muted transition-colors hover:border-accent-primary/40 hover:text-accent-primary"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-muted transition-colors hover:border-accent-primary/40 hover:text-accent-primary"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ showAllLink = true }: { showAllLink?: boolean }) {
  const { projects } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Projects"
            title="Selected projects & explorations."
            description="Practical applications and concepts built while learning full-stack engineering and UI design."
          />

          {showAllLink && (
            <Link
              to="/projects"
              className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary hover:underline"
            >
              <span>Explore all projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-accent-primary text-slate-950'
                    : 'border border-border-subtle bg-bg-secondary text-text-muted hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={FolderGit2}
            title="No projects in this category"
            description="Switch filters or add new projects from the Admin Dashboard."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
