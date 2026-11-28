import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  FolderKanban,
  Github,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ConfirmModal } from '@/components/admin/ConfirmModal';
import { FileUploader } from '@/components/admin/FileUploader';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useSiteData } from '@/context/SiteDataContext';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import {
  createProject,
  deleteProject,
  getAllProjects,
  updateProject,
} from '@/services/projectService';
import { ProjectItem, PublishStatus } from '@/types';
import { slugify } from '@/utils/slugify';

interface ProjectFormState {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologiesText: string;
  featuresText: string;
  coverImageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  status: PublishStatus;
  order: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  slug: '',
  category: 'Web Development',
  shortDescription: '',
  fullDescription: '',
  technologiesText: '',
  featuresText: '',
  coverImageUrl: '',
  githubUrl: '',
  liveDemoUrl: '',
  featured: false,
  status: 'published',
  order: 1,
};

export function AdminProjectsPage() {
  const { refreshSiteData } = useSiteData();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getAllProjects();
      setProjects(list);
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to load projects.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: projects.length + 1 });
    setEditorOpen(true);
  };

  const openEdit = (project: ProjectItem) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      slug: project.slug,
      category: project.category,
      shortDescription: project.shortDescription,
      fullDescription: project.fullDescription,
      technologiesText: project.technologies.join(', '),
      featuresText: project.features.join('\n'),
      coverImageUrl: project.coverImageUrl,
      githubUrl: project.githubUrl,
      liveDemoUrl: project.liveDemoUrl,
      featured: project.featured,
      status: project.status,
      order: project.order,
    });
    setEditorOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (form.title.trim().length < 2) {
      setError('Project title must be at least 2 characters.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.slug || form.title),
      category: form.category.trim() || 'Web Development',
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim() || form.shortDescription.trim(),
      technologies: form.technologiesText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      features: form.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      coverImageUrl: form.coverImageUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      liveDemoUrl: form.liveDemoUrl.trim(),
      featured: form.featured,
      status: form.status,
      order: Number(form.order) || 1,
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateProject(editingId, payload);
        setSuccessMsg('Project updated.');
      } else {
        await createProject(payload);
        setSuccessMsg('Project created.');
      }
      setEditorOpen(false);
      await loadProjects();
      await refreshSiteData();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to save project.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProject(deleteTarget.id);
      setDeleteTarget(null);
      await loadProjects();
      await refreshSiteData();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to delete project.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Manage Projects"
      subtitle="Add, edit, feature, and publish portfolio projects"
      actions={
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-3.5 py-2 text-xs font-semibold text-slate-950"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Project</span>
        </button>
      }
    >
      <SeoHead title="Manage Projects" noIndex />

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {editorOpen && (
        <form
          onSubmit={handleSave}
          className="mb-8 rounded-2xl border border-accent-primary/30 bg-bg-secondary p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              {editingId ? 'Edit Project' : 'New Project'}
            </h2>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="text-text-muted hover:text-text-primary"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-text-muted">Project Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    title: e.target.value,
                    slug: editingId ? f.slug : slugify(e.target.value),
                  }))
                }
                placeholder="e.g. Explore Nepal"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">URL Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))}
                placeholder="explore-nepal"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 font-mono text-xs text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-text-muted">Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, status: e.target.value as PublishStatus }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-text-muted">Short Description</label>
            <textarea
              rows={2}
              value={form.shortDescription}
              onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-text-muted">
              Full Description (Markdown)
            </label>
            <textarea
              rows={6}
              value={form.fullDescription}
              onChange={(e) => setForm((f) => ({ ...f, fullDescription: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary p-3.5 font-mono text-xs text-text-primary focus:border-accent-primary focus:outline-none"
            />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-text-muted">
                Technologies (comma separated)
              </label>
              <input
                type="text"
                value={form.technologiesText}
                onChange={(e) => setForm((f) => ({ ...f, technologiesText: e.target.value }))}
                placeholder="HTML, CSS, JavaScript"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Key Features (one per line)
              </label>
              <textarea
                rows={3}
                value={form.featuresText}
                onChange={(e) => setForm((f) => ({ ...f, featuresText: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">GitHub URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">Live Demo URL</label>
              <input
                type="url"
                value={form.liveDemoUrl}
                onChange={(e) => setForm((f) => ({ ...f, liveDemoUrl: e.target.value }))}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <FileUploader
              category="projects"
              label="Project Cover Image"
              value={form.coverImageUrl}
              onChange={(url) => setForm((f) => ({ ...f, coverImageUrl: url }))}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
            <label className="flex items-center gap-2 text-sm text-text-primary">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                className="h-4 w-4 accent-accent-primary"
              />
              <span>Featured Project</span>
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-xl border border-border-subtle bg-bg-primary px-4 py-2 text-xs font-medium text-text-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-accent-primary px-5 py-2 text-xs font-semibold text-slate-950 disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </div>
        </form>
      )}

      {loading ? (
        <LoadingSpinner label="Loading projects..." />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects in Firestore yet"
          description="Click Add Project above or initialize default starter data from the Overview page."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-secondary p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        project.status === 'published'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className="font-mono text-xs text-accent-primary">
                      {project.category}
                    </span>
                  </div>
                  {project.featured && (
                    <span className="rounded-full bg-accent-secondary/15 px-2.5 py-0.5 text-[11px] text-accent-secondary">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-semibold text-text-primary">{project.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border-subtle bg-bg-primary px-2 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  {project.githubUrl && <Github className="h-4 w-4 text-accent-primary" />}
                  {project.liveDemoUrl && <ExternalLink className="h-4 w-4 text-accent-primary" />}
                  <span className="font-mono">#{project.order}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary hover:border-accent-primary/40"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(project)}
                    aria-label={`Delete ${project.title}`}
                    className="inline-flex items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 p-1.5 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
