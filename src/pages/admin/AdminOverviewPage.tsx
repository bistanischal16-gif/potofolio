import {
  CheckCircle2,
  Database,
  FileEdit,
  FilePlus2,
  FileText,
  FolderKanban,
  Mail,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useSiteData } from '@/context/SiteDataContext';
import { getAllBlogs } from '@/services/blogService';
import { getContactMessages } from '@/services/contactService';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { getAllProjects } from '@/services/projectService';
import { seedInitialPortfolioData } from '@/services/seedService';

export function AdminOverviewPage() {
  const { refreshSiteData } = useSiteData();
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);
  const [stats, setStats] = useState({
    publishedBlogs: 0,
    draftBlogs: 0,
    totalProjects: 0,
    totalMessages: 0,
    unreadMessages: 0,
  });

  const loadStats = async () => {
    setLoading(true);
    try {
      const [blogs, projects, messages] = await Promise.all([
        getAllBlogs(),
        getAllProjects(),
        getContactMessages(),
      ]);
      setStats({
        publishedBlogs: blogs.filter((b) => b.status === 'published').length,
        draftBlogs: blogs.filter((b) => b.status === 'draft').length,
        totalProjects: projects.length,
        totalMessages: messages.length,
        unreadMessages: messages.filter((m) => m.status === 'unread').length,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadStats();
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await seedInitialPortfolioData();
      await refreshSiteData();
      await loadStats();
      setSeedMessage(
        `Initialized: Profile (${res.seededProfile ? 'created' : 'kept existing'}), Settings (${
          res.seededSettings ? 'created' : 'kept existing'
        }), ${res.seededSkills} skills, ${res.seededProjects} projects.`
      );
    } catch (err) {
      setSeedMessage(getReadableFirebaseError(err, 'Failed to initialize Firestore data.'));
    } finally {
      setSeeding(false);
    }
  };

  const statCards = [
    {
      label: 'Published Blogs',
      value: stats.publishedBlogs,
      icon: FileText,
      to: '/admin/blogs',
      accent: 'text-accent-primary bg-accent-primary/10',
    },
    {
      label: 'Draft Blogs',
      value: stats.draftBlogs,
      icon: FileEdit,
      to: '/admin/blogs',
      accent: 'text-amber-400 bg-amber-400/10',
    },
    {
      label: 'Total Projects',
      value: stats.totalProjects,
      icon: FolderKanban,
      to: '/admin/projects',
      accent: 'text-accent-secondary bg-accent-secondary/10',
    },
    {
      label: 'Contact Messages',
      value: stats.totalMessages,
      badge: stats.unreadMessages > 0 ? `${stats.unreadMessages} unread` : undefined,
      icon: Mail,
      to: '/admin/messages',
      accent: 'text-emerald-400 bg-emerald-400/10',
    },
  ];

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Live summary of your portfolio content and inbox"
      actions={
        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-3.5 py-2 text-xs font-semibold text-slate-950"
        >
          <FilePlus2 className="h-3.5 w-3.5" />
          <span>New Blog</span>
        </Link>
      }
    >
      <SeoHead title="Admin Overview" noIndex />

      {loading ? (
        <LoadingSpinner label="Loading dashboard metrics..." />
      ) : (
        <div className="space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 transition-colors hover:border-accent-primary/40"
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    {card.badge && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-3xl font-bold text-text-primary">{card.value}</p>
                  <p className="mt-1 text-xs font-medium text-text-muted">{card.label}</p>
                </Link>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <h2 className="text-base font-semibold text-text-primary">Quick Actions</h2>
              <p className="mt-1 text-xs text-text-muted">
                Jump directly into managing your public portfolio content.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  to="/admin/blogs/new"
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 text-sm font-medium text-text-primary hover:border-accent-primary/40"
                >
                  Write a New Article
                </Link>
                <Link
                  to="/admin/projects"
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 text-sm font-medium text-text-primary hover:border-accent-primary/40"
                >
                  Manage Projects
                </Link>
                <Link
                  to="/admin/skills"
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 text-sm font-medium text-text-primary hover:border-accent-primary/40"
                >
                  Update Skills
                </Link>
                <Link
                  to="/admin/profile"
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 text-sm font-medium text-text-primary hover:border-accent-primary/40"
                >
                  Edit Profile & CV
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <div className="flex items-center gap-2.5">
                <Database className="h-5 w-5 text-accent-primary" />
                <h2 className="text-base font-semibold text-text-primary">
                  Firestore Starter Seed
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                First time connecting Firebase? Populate empty Firestore collections with Nischal
                Bist&apos;s initial profile, skills, settings, Explore Nepal, and DoConnect entries.
                Existing documents are never overwritten.
              </p>

              <button
                type="button"
                onClick={handleSeed}
                disabled={seeding}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-accent-primary/40 bg-accent-primary/10 px-4 py-2.5 text-xs font-semibold text-accent-primary hover:bg-accent-primary/20 disabled:opacity-60"
              >
                <Database className="h-4 w-4" />
                <span>{seeding ? 'Initializing Firestore...' : 'Initialize Missing Default Data'}</span>
              </button>

              {seedMessage && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-border-subtle bg-bg-primary p-3 text-xs text-text-primary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                  <span>{seedMessage}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
