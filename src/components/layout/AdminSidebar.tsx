import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  FileText,
  FileEdit,
  FolderKanban,
  MessageSquare,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { label: 'Overview', to: '/admin', icon: Home },
  { label: 'Blogs', to: '/admin/blogs', icon: FileText },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Skills', to: '/admin/skills', icon: FileEdit },
  { label: 'Messages', to: '/admin/messages', icon: MessageSquare },
  { label: 'Profile', to: '/admin/profile', icon: User },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border-subtle bg-bg-secondary lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-border-subtle px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-primary/10 font-mono text-xs font-bold text-accent-primary">
          NB
        </span>
        <span className="text-sm font-semibold text-text-primary">Admin Panel</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.to === '/admin'
              ? location.pathname === '/admin'
              : location.pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-accent-primary/10 text-accent-primary'
                  : 'text-text-muted hover:bg-bg-primary hover:text-text-primary'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border-subtle px-3 py-4">
        <Link
          to="/"
          className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-muted hover:bg-bg-primary hover:text-text-primary"
        >
          <Home className="h-4 w-4" />
          <span>View Site</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
