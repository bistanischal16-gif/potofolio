import { Edit3, ExternalLink, FilePlus2, FileText, Globe, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ConfirmModal } from '@/components/admin/ConfirmModal';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { deleteBlog, getAllBlogs, updateBlog } from '@/services/blogService';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { BlogPost } from '@/types';
import { formatDisplayDate } from '@/utils/dateFormat';

export function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getAllBlogs();
      setBlogs(list);
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to load blog posts.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBlogs();
  }, []);

  const handleToggleStatus = async (post: BlogPost) => {
    const nextStatus = post.status === 'published' ? 'draft' : 'published';
    try {
      await updateBlog(post.id, { status: nextStatus }, Boolean(post.publishedAt));
      await loadBlogs();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to update status.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteBlog(deleteTarget.id);
      setDeleteTarget(null);
      await loadBlogs();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to delete blog post.'));
    } finally {
      setDeleting(false);
    }
  };

  const filtered = blogs.filter((b) => filter === 'all' || b.status === filter);

  return (
    <AdminLayout
      title="Manage Blogs"
      subtitle="Create, edit, publish, or archive blog articles"
      actions={
        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-3.5 py-2 text-xs font-semibold text-slate-950"
        >
          <FilePlus2 className="h-3.5 w-3.5" />
          <span>Add New Blog</span>
        </Link>
      }
    >
      <SeoHead title="Manage Blogs" noIndex />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {(['all', 'published', 'draft'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === status
                ? 'bg-accent-primary text-slate-950'
                : 'border border-border-subtle bg-bg-secondary text-text-muted hover:text-text-primary'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading blog articles..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No blog posts found"
          description="Create your first blog article to publish technical notes on your portfolio."
          action={
            <Link
              to="/admin/blogs/new"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-4 py-2 text-xs font-semibold text-slate-950"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>Write New Blog</span>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-secondary p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      post.status === 'published'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {post.status}
                  </span>
                  <span className="font-mono text-xs text-accent-primary">{post.category}</span>
                  {post.featured && (
                    <span className="rounded-full bg-accent-secondary/15 px-2 py-0.5 text-[11px] text-accent-secondary">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-2 truncate text-base font-semibold text-text-primary">
                  {post.title}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  /{post.slug} · {post.readingTimeMinutes} min read
                  {post.updatedAt ? ` · Updated ${formatDisplayDate(post.updatedAt)}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(post)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary hover:border-accent-primary/40"
                >
                  <Globe className="h-3.5 w-3.5 text-accent-primary" />
                  <span>{post.status === 'published' ? 'Unpublish' : 'Publish'}</span>
                </button>

                {post.status === 'published' && (
                  <Link
                    to={`/blog/${post.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-medium text-text-muted hover:text-text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>View</span>
                  </Link>
                )}

                <Link
                  to={`/admin/blogs/edit/${post.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary hover:border-accent-primary/40"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(post)}
                  aria-label={`Delete ${post.title}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Blog Post"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title}"? This action cannot be undone.`}
        busy={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
