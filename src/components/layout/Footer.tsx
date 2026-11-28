import { Github, Linkedin, Lock, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '@/context/SiteDataContext';

export function Footer() {
  const { profile, settings } = useSiteData();
  const githubUrl = settings.githubUrl || profile.githubUrl;
  const linkedinUrl = settings.linkedinUrl || profile.linkedinUrl;
  const contactEmail = settings.contactEmail || profile.email;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 font-semibold text-text-primary">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary font-mono text-xs font-bold text-accent-primary">
                NB
              </span>
              <span>{profile.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              {profile.professionalTitle}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent-primary" />
              <span>{profile.location}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <span className="font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
              Navigation
            </span>
            <div className="mt-1 grid grid-cols-2 gap-2 text-text-muted">
              <Link to="/" className="hover:text-accent-primary">Home</Link>
              <Link to="/about" className="hover:text-accent-primary">About</Link>
              <Link to="/projects" className="hover:text-accent-primary">Projects</Link>
              {settings.showBlogSection && (
                <Link to="/blog" className="hover:text-accent-primary">Blog</Link>
              )}
              <Link to="/contact" className="hover:text-accent-primary">Contact</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
              Connect
            </span>
            <div className="flex items-center gap-3">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-muted transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-muted transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-muted transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {profile.name}. {settings.footerText}
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-text-muted/80 transition-colors hover:text-accent-primary"
          >
            <Lock className="h-3 w-3" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
