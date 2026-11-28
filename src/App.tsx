
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BootLoader } from '@/components/common/BootLoader';
import { LoadingSpinner } from '@/components/common/StateFeedback';
import { ProtectedAdminRoute } from '@/components/layout/ProtectedAdminRoute';
import { AuthProvider } from '@/context/AuthContext';
import { SiteDataProvider } from '@/context/SiteDataContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AboutPage } from '@/pages/AboutPage';
import { BlogDetailPage } from '@/pages/BlogDetailPage';
import { BlogListPage } from '@/pages/BlogListPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';

const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage }))
);
const AdminBlogsPage = lazy(() =>
  import('@/pages/admin/AdminBlogsPage').then((m) => ({ default: m.AdminBlogsPage }))
);
const AdminBlogEditorPage = lazy(() =>
  import('@/pages/admin/AdminBlogEditorPage').then((m) => ({ default: m.AdminBlogEditorPage }))
);
const AdminProjectsPage = lazy(() =>
  import('@/pages/admin/AdminProjectsPage').then((m) => ({ default: m.AdminProjectsPage }))
);
const AdminSkillsPage = lazy(() =>
  import('@/pages/admin/AdminSkillsPage').then((m) => ({ default: m.AdminSkillsPage }))
);
const AdminProfilePage = lazy(() =>
  import('@/pages/admin/AdminProfilePage').then((m) => ({ default: m.AdminProfilePage }))
);
const AdminMessagesPage = lazy(() =>
  import('@/pages/admin/AdminMessagesPage').then((m) => ({ default: m.AdminMessagesPage }))
);
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-bg-primary">
            <LoadingSpinner label="Loading..." />
          </div>
        }
      >
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Routes */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<AdminOverviewPage />} />
            <Route path="/admin/blogs" element={<AdminBlogsPage />} />
            <Route path="/admin/blogs/new" element={<AdminBlogEditorPage />} />
            <Route path="/admin/blogs/edit/:id" element={<AdminBlogEditorPage />} />
            <Route path="/admin/projects" element={<AdminProjectsPage />} />
            <Route path="/admin/skills" element={<AdminSkillsPage />} />
            <Route path="/admin/profile" element={<AdminProfilePage />} />
            <Route path="/admin/messages" element={<AdminMessagesPage />} />
            <Route path="/admin/settings" element={<AdminSettingsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AuthProvider>
          <SiteDataProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
              <ScrollToTop />
              <BootLoader visible={booting} />
              <AnimatedRoutes />
            </BrowserRouter>
          </SiteDataProvider>
        </AuthProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
