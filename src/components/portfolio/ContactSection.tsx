import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SectionHeader, SectionReveal } from '@/components/common/SectionReveal';
import { useSiteData } from '@/context/SiteDataContext';
import { submitContactMessage } from '@/services/contactService';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { validateContactForm } from '@/utils/validators';

export function ContactSection() {
  const { profile, settings } = useSiteData();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const githubUrl = settings.githubUrl || profile.githubUrl;
  const linkedinUrl = settings.linkedinUrl || profile.linkedinUrl;
  const contactEmail = settings.contactEmail || profile.email;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setSubmitError(null);

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors as Record<string, string>);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await submitContactMessage(form);
      setSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitError(getReadableFirebaseError(err, 'Unable to send your message right now.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionReveal>
        <SectionHeader
          eyebrow="Contact"
          title="Let's connect and build something meaningful."
          description="Have a question, project idea, or collaboration opportunity? Send a message directly and it will be stored securely in my inbox."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-7">
              <h3 className="text-base font-semibold text-text-primary">Direct Links</h3>
              <p className="mt-2 text-sm text-text-muted">
                Prefer reaching out directly? Connect with me via email or social platforms.
              </p>

              <div className="mt-6 space-y-4">
                {contactEmail && (
                  <a
                    href={`mailto:${contactEmail}`}
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5 text-sm text-text-primary transition-colors hover:border-accent-primary/40"
                  >
                    <Mail className="h-4 w-4 text-accent-primary" />
                    <span className="truncate">{contactEmail}</span>
                  </a>
                )}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5 text-sm text-text-primary transition-colors hover:border-accent-primary/40"
                  >
                    <Github className="h-4 w-4 text-accent-primary" />
                    <span>GitHub Profile</span>
                  </a>
                )}

                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5 text-sm text-text-primary transition-colors hover:border-accent-primary/40"
                  >
                    <Linkedin className="h-4 w-4 text-accent-primary" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}

                <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5 text-sm text-text-muted">
                  <MapPin className="h-4 w-4 text-accent-secondary" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8"
            >
              {success && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-semibold">Message sent successfully</p>
                    <p className="mt-0.5 text-xs opacity-90">
                      Thank you for reaching out. I will review your message shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-text-muted">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="What is this regarding?"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1 text-xs text-red-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
