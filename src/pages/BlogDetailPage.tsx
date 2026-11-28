import { ArrowLeft, BookOpen, Calendar, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { MainLayout } from '@/components/layout/MainLayout';
import { BlogCard } from '@/components/portfolio/BlogCard';
import { useSiteData } from '@/context/SiteDataContext';
import { getPublishedBlogBySlug } from '@/services/blogService';
import { BlogPost } from '@/types';
import { formatDisplayDate } from '@/utils/dateFormat';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { profile } = useSiteData();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let mounted = true;
    setLoading(true);
    getPublishedBlogBySlug(slug)
      .then((res) => {
        if (!mounted) return;
        setPost(res.post);
        setRelated(res.related);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  return (
    <MainLayout>
      {post && (
        <SeoHead
          title={post.seoTitle || post.title}
          description={post.seoDescription || post.excerpt}
          image={post.coverImageUrl || undefined}
          type="article"
        />
      )}

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blog</span>
        </Link>

        {loading ? (
          <LoadingSpinner label="Loading article..." />
        ) : !post ? (
          <div className="mt-8">
            <EmptyState
              icon={BookOpen}
              title="Article not found"
              description="This article may have been unpublished or moved."
              action={
                <Link
                  to="/blog"
                  className="rounded-xl bg-accent-primary px-4 py-2 text-sm font-semibold text-slate-950"
                >
                  Browse all articles
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
              <span className="rounded-md bg-accent-primary/10 px-2.5 py-1 font-mono font-medium text-accent-primary">
                {post.category}
              </span>
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDisplayDate(post.publishedAt)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-text-muted">{post.excerpt}</p>

            <div className="mt-5 flex items-center gap-3 border-y border-border-subtle py-4 text-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary/15 font-mono text-xs font-bold text-accent-primary">
                NB
              </span>
              <div>
                <p className="font-medium text-text-primary">{profile.name}</p>
                <p className="text-xs text-text-muted">{profile.professionalTitle}</p>
              </div>
            </div>

            {post.coverImageUrl && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary">
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="max-h-[460px] w-full object-cover"
                />
              </div>
            )}

            <div className="mt-10 rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-10">
              <MarkdownRenderer content={post.content} />

              {post.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2 border-t border-border-subtle pt-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1 font-mono text-xs text-text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {related.length > 0 && (
              <div className="mt-16 border-t border-border-subtle pt-12">
                <h2 className="text-xl font-bold text-text-primary">Related Articles</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {related.map((item) => (
                    <BlogCard key={item.id} post={item} />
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
