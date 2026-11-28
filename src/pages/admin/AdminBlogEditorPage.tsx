import { ArrowLeft, Eye, PenLine, Save, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FileUploader } from '@/components/admin/FileUploader';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { SeoHead } from '@/components/common/SeoHead';
import { LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { createBlog, getBlogById, updateBlog } from '@/services/blogService';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { PublishStatus } from '@/types';
import { calculateReadingTime } from '@/utils/readingTime';
import { slugify } from '@/utils/slugify';

export function AdminBlogEditorPage() {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [hadPublishedAt, setHadPublishedAt] = useState(false);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [tagsInput, setTagsInput] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [content, setContent] = useState('');
  const [featured, setFeatured] = useState(false);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getBlogById(id)
      .then((post) => {
        if (!post) {
          setError('Blog post not found.');
          return;
        }
        setTitle(post.title);
        setSlug(post.slug);
        setSlugTouched(true);
        setCategory(post.category);
        setTagsInput(post.tags.join(', '));
        setExcerpt(post.excerpt);
        setCoverImageUrl(post.coverImageUrl);
        setContent(post.content);
        setFeatured(post.featured);
        setSeoTitle(post.seoTitle);
        setSeoDescription(post.seoDescription);
        setHadPublishedAt(Boolean(post.publishedAt));
      })
      .catch((err) => setError(getReadableFirebaseError(err, 'Failed to load blog post.')))
      .finally(() => setLoading(false));
  }, [id]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleSave = async (status: PublishStatus, e?: FormEvent) => {
    e?.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError('Title must be at least 2 characters.');
      return;
    }
    if (!content.trim()) {
      setError('Article content cannot be empty.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: title.trim(),
      slug: slugify(slug || title),
      category: category.trim() || 'General',
      tags,
      excerpt: excerpt.trim() || content.trim().slice(0, 150),
      coverImageUrl: coverImageUrl.trim(),
      content,
      featured,
      status,
      seoTitle: seoTitle.trim() || title.trim(),
      seoDescription: seoDescription.trim() || excerpt.trim(),
    };

    setSaving(true);
    try {
      if (isEditing && id) {
        await updateBlog(id, payload, hadPublishedAt);
      } else {
        await createBlog(payload);
      }
      navigate('/admin/blogs');
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to save blog post.'));
    } finally {
      setSaving(false);
    }
  };

  const readingTime = calculateReadingTime(content);

  return (
    <AdminLayout
      title={isEditing ? 'Edit Blog Post' : 'Add New Blog'}
      subtitle="Write in Markdown with automatic reading time and SEO fields"
      actions={
        <Link
          to="/admin/blogs"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </Link>
      }
    >
      <SeoHead title={isEditing ? 'Edit Blog' : 'New Blog'} noIndex />

      {loading ? (
        <LoadingSpinner label="Loading blog editor..." />
      ) : (
        <form onSubmit={(e) => handleSave('published', e)} className="mx-auto max-w-5xl space-y-6">
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
              {error}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-text-muted">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Getting Started with Full-Stack TypeScript"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-muted">Slug</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugify(e.target.value));
                    }}
                    placeholder="article-url-slug"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2 font-mono text-xs text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-muted">Excerpt</label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Short summary shown on the blog listing card..."
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-text-muted">Content (Markdown)</span>
                    <span className="font-mono text-[11px] text-accent-primary">
                      ~{readingTime} min read
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewMode((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary"
                  >
                    {previewMode ? (
                      <>
                        <PenLine className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </>
                    )}
                  </button>
                </div>

                {previewMode ? (
                  <div className="min-h-[340px] rounded-xl border border-border-subtle bg-bg-primary p-5">
                    <MarkdownRenderer content={content || '*Nothing to preview yet.*'} />
                  </div>
                ) : (
                  <textarea
                    rows={16}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your article in Markdown..."
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary p-4 font-mono text-sm leading-relaxed text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                )}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
                <h2 className="text-sm font-semibold text-text-primary">Publishing</h2>

                <label className="flex items-center gap-2.5 text-sm text-text-primary">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-border-subtle accent-accent-primary"
                  />
                  <span>Mark as Featured Article</span>
                </label>

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSave('published')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-primary px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{saving ? 'Saving...' : 'Publish Blog'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSave('draft')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent-primary/40 disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save as Draft</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
                <FileUploader
                  category="blogs"
                  label="Cover Image"
                  value={coverImageUrl}
                  onChange={setCoverImageUrl}
                />

                <div>
                  <label className="block text-xs font-medium text-text-muted">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Web Development"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-muted">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="react, typescript, firebase"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
                <h2 className="text-sm font-semibold text-text-primary">SEO Metadata</h2>
                <div>
                  <label className="block text-xs font-medium text-text-muted">SEO Title</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="Custom search title (optional)"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-muted">
                    SEO Description
                  </label>
                  <textarea
                    rows={3}
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Meta description for search engines"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
