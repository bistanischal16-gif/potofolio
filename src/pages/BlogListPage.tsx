import { BookOpen, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SectionHeader } from '@/components/common/SectionReveal';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { MainLayout } from '@/components/layout/MainLayout';
import { BlogCard } from '@/components/portfolio/BlogCard';
import { getPublishedBlogs } from '@/services/blogService';
import { BlogPost } from '@/types';

const PAGE_SIZE = 6;

export function BlogListPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    getPublishedBlogs({
      page,
      pageSize: PAGE_SIZE,
      category: selectedCategory,
      search,
    })
      .then((res) => {
        if (!mounted) return;
        setPosts(res.posts);
        setCategories(res.categories);
        setTotalPages(res.totalPages);
      })
      .catch(() => {
        if (mounted) setError('Unable to load articles right now.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [page, selectedCategory, search]);

  const featuredPost = page === 1 && !search && selectedCategory === 'All'
    ? posts.find((p) => p.featured)
    : undefined;

  const remainingPosts = featuredPost
    ? posts.filter((p) => p.id !== featuredPost.id)
    : posts;

  return (
    <MainLayout>
      <SeoHead
        title="Blog"
        description="Articles and technical notes by Nischal Bist on web development, software engineering, and learning."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Blog"
          title="Articles & developer notes."
          description="Published writings on web development, programming fundamentals, and UI/UX explorations."
        />

        {/* Search & Category Filter */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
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

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles or tags..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-border-subtle bg-bg-secondary py-2 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-accent-primary focus:outline-none"
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading blog articles..." />
        ) : error ? (
          <EmptyState icon={BookOpen} title="Could not load blog" description={error} />
        ) : posts.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No published articles found"
            description={
              search || selectedCategory !== 'All'
                ? 'No published articles match your current filter.'
                : 'No blog articles have been published yet. Publish your first post from the Admin Dashboard.'
            }
          />
        ) : (
          <div className="space-y-8">
            {featuredPost && <BlogCard post={featuredPost} featuredLayout />}

            {remainingPosts.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {remainingPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-6">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-primary disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="font-mono text-xs text-text-muted">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-primary disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
