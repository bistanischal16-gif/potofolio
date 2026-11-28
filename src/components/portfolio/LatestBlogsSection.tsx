import { ArrowUpRight, BookOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { useSiteData } from '@/context/SiteDataContext';
import { getPublishedBlogs } from '@/services/blogService';
import { BlogPost } from '@/types';
import { BlogCard } from './BlogCard';

export function LatestBlogsSection() {
  const { settings } = useSiteData();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!settings.showBlogSection) {
      setLoading(false);
      return;
    }
    let mounted = true;
    getPublishedBlogs({ page: 1, pageSize: 3 })
      .then((res) => {
        if (mounted) setPosts(res.posts);
      })
      .catch(() => {
        if (mounted) setPosts([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [settings.showBlogSection]);

  if (!settings.showBlogSection) return null;

  return (
    <section id="blog" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Writing"
            title="Latest articles & engineering notes."
            description="Thoughts, study notes, and explorations on software engineering, web development, and design."
          />

          <Link
            to="/blog"
            className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary hover:underline"
          >
            <span>All articles</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading articles..." />
        ) : posts.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No published articles yet"
            description="Published blog posts from Firestore will appear here automatically."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </SectionReveal>
    </section>
  );
}
