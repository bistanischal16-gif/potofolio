import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { MainLayout } from '@/components/layout/MainLayout';

export function NotFoundPage() {
  return (
    <MainLayout>
      <SeoHead title="Page Not Found" noIndex />
      <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-sm font-semibold text-accent-primary">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-text-muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </section>
    </MainLayout>
  );
}
