import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TypingTitle } from '@/components/common/TypingTitle';
import { useSiteData } from '@/context/SiteDataContext';

export function HeroSection() {
  const { profile, settings } = useSiteData();
  const prefersReduced = useReducedMotion();
  const [cvNotice, setCvNotice] = useState(false);

  const githubUrl = settings.githubUrl || profile.githubUrl;
  const linkedinUrl = settings.linkedinUrl || profile.linkedinUrl;

  const handleDownloadCv = () => {
    if (profile.cvUrl) {
      window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
    } else {
      setCvNotice(true);
      window.setTimeout(() => setCvNotice(false), 4000);
    }
  };

  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary/80 px-3.5 py-1.5 text-xs font-medium text-text-muted">
            <span className="h-2 w-2 rounded-full bg-accent-primary" />
            <MapPin className="h-3.5 w-3.5 text-accent-primary" />
            <span>{profile.location}</span>
            <span className="text-border-subtle">|</span>
            <span className="text-text-primary">{settings.availabilityStatus}</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            <span className="block">{profile.name}</span>
          </h1>

          <div className="mt-4 min-h-[2rem] font-mono text-base font-medium text-accent-primary sm:text-lg">
            <TypingTitle titles={profile.typingTitles} />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            {profile.introduction}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleDownloadCv}
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>

            <div className="flex items-center gap-2 sm:ml-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-text-muted transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-text-muted transition-colors hover:border-accent-primary/50 hover:text-accent-primary"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          {cvNotice && (
            <p className="mt-3 text-xs text-accent-primary">
              CV PDF is not uploaded yet. Upload your CV from the Admin Dashboard &rarr; Profile Settings.
            </p>
          )}
        </motion.div>

        {/* Right Profile Image / Replaceable Placeholder */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative mx-auto max-w-sm overflow-hidden rounded-2xl p-3 shadow-card">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border-subtle bg-bg-primary">
              {profile.profileImageUrl ? (
                <img
                  src={profile.profileImageUrl}
                  alt={`${profile.name} portrait`}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-bg-secondary via-bg-primary to-bg-tertiary p-6 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-accent-primary/30 bg-accent-primary/10 text-accent-primary">
                    <User className="h-11 w-11" />
                  </div>
                  <p className="mt-5 font-mono text-xs tracking-wider text-accent-primary uppercase">
                    Profile Photo Placeholder
                  </p>
                  <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-text-muted">
                    Upload your photo anytime via Admin Dashboard &rarr; Profile Settings.
                  </p>
                </div>
              )}

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-border-subtle bg-bg-primary/85 px-4 py-3 backdrop-blur-md">
                <p className="font-mono text-[11px] text-accent-primary">currently.exploring</p>
                <p className="mt-0.5 text-xs font-medium text-text-primary">
                  {profile.currentlyExploring}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-14 flex justify-center lg:mt-16">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 text-xs font-mono text-text-muted transition-colors hover:text-accent-primary"
        >
          <span>scroll</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
