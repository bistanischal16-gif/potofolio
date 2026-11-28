import { ArrowLeft, CheckCircle2, ExternalLink, FolderGit2, Github } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProjectCard } from '@/components/portfolio/ProjectsSection';
import { useSiteData } from '@/context/SiteDataContext';
import { getProjectBySlug } from '@/services/projectService';
import { ProjectItem } from '@/types';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useSiteData();
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let mounted = true;
    setLoading(true);
    getProjectBySlug(slug)
      .then((res) => {
        if (mounted) setProject(res);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const otherProjects = projects.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <MainLayout>
      {project && (
        <SeoHead
          title={project.title}
          description={project.shortDescription}
          image={project.coverImageUrl || undefined}
        />
      )}

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {loading ? (
          <LoadingSpinner label="Loading project details..." />
        ) : !project ? (
          <div className="mt-8">
            <EmptyState
              icon={FolderGit2}
              title="Project not found"
              description="This project may have been moved or is not currently published."
              action={
                <Link
                  to="/projects"
                  className="rounded-xl bg-accent-primary px-4 py-2 text-sm font-semibold text-slate-950"
                >
                  Browse all projects
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-accent-primary/10 px-3 py-1 font-mono text-xs font-medium text-accent-primary">
                {project.category}
              </span>
              {project.featured && (
                <span className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-3 py-1 text-xs font-medium text-accent-secondary">
                  Featured Project
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {project.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-95"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary/40"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>

            {project.coverImageUrl && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary">
                <img
                  src={project.coverImageUrl}
                  alt={project.title}
                  className="max-h-[460px] w-full object-cover"
                />
              </div>
            )}

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
                <h2 className="font-mono text-xs font-semibold tracking-wider text-accent-primary uppercase">
                  Technologies Used
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.features.length > 0 && (
                <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
                  <h2 className="font-mono text-xs font-semibold tracking-wider text-accent-primary uppercase">
                    Key Highlights
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-text-muted">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-10 rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
              <MarkdownRenderer content={project.fullDescription} />
            </div>

            {otherProjects.length > 0 && (
              <div className="mt-16 border-t border-border-subtle pt-12">
                <h2 className="text-xl font-bold text-text-primary">More Projects</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {otherProjects.map((item) => (
                    <ProjectCard key={item.id} project={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </article>
    </MainLayout>
  );
}
