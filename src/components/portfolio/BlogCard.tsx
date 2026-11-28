import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogPost } from '@/types';
import { formatDisplayDate } from '@/utils/dateFormat';

export function BlogCard({ post, featuredLayout = false }: { post: BlogPost; featuredLayout?: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary transition-colors hover:border-accent-primary/40 ${
        featuredLayout ? 'md:grid md:grid-cols-12' : ''
      }`}
    >
      <Link
        to={`/blog/${post.slug}`}
        className={`relative block overflow-hidden bg-bg-primary ${
          featuredLayout ? 'aspect-[16/10] md:col-span-5 md:aspect-auto' : 'aspect-[16/9]'
        }`}
      >
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full min-h-[180px] w-full flex-col justify-between bg-gradient-to-br from-bg-secondary via-bg-primary to-bg-tertiary p-6">
            <span className="w-fit rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-accent-primary">
              {post.category}
            </span>
            <BookOpen className="h-8 w-8 text-accent-primary/40" />
          </div>
        )}
      </Link>

      <div className={`flex flex-1 flex-col p-6 ${featuredLayout ? 'md:col-span-7 md:p-8' : ''}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
          <span className="font-mono text-accent-primary">{post.category}</span>
          {post.featured && (
            <span className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-2.5 py-0.5 text-[11px] font-medium text-accent-secondary">
              Featured
            </span>
          )}
          {post.publishedAt && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDisplayDate(post.publishedAt)}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTimeMinutes} min read
          </span>
        </div>

        <Link to={`/blog/${post.slug}`} className="mt-3 block">
          <h3 className="text-lg font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-primary sm:text-xl">
            {post.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border-subtle bg-bg-primary px-2 py-0.5 font-mono text-[11px] text-text-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 border-t border-border-subtle pt-4">
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors group-hover:text-accent-primary"
          >
            <span>Read article</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
