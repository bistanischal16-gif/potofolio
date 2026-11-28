import { CheckCircle2, Save } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useSiteData } from '@/context/SiteDataContext';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { getSettings, saveSettings } from '@/services/settingsService';
import { WebsiteSettings } from '@/types';

export function AdminSettingsPage() {
  const { refreshSiteData } = useSiteData();
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    getSettings()
      .then(setSettings)
      .catch((err) => setError(getReadableFirebaseError(err, 'Failed to load settings.')))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setError(null);
    setSuccess(null);
    setSaving(true);

    try {
      await saveSettings(settings);
      await refreshSiteData();
      setSuccess('Website settings updated.');
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to save website settings.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Website Settings"
      subtitle="Global SEO defaults, availability badge, social links, and visibility toggles"
    >
      <SeoHead title="Website Settings" noIndex />

      {loading || !settings ? (
        <LoadingSpinner label="Loading website settings..." />
      ) : (
        <form onSubmit={handleSave} className="mx-auto max-w-3xl space-y-6">
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
              {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>{success}</span>
            </div>
          )}

          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-text-muted">Site Title</label>
                <input
                  type="text"
                  value={settings.siteTitle}
                  onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-muted">Site Tagline</label>
                <input
                  type="text"
                  value={settings.siteTagline}
                  onChange={(e) => setSettings({ ...settings, siteTagline: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Default SEO Description
              </label>
              <textarea
                rows={2}
                value={settings.defaultSeoDescription}
                onChange={(e) => setSettings({ ...settings, defaultSeoDescription: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Availability Status Badge
              </label>
              <input
                type="text"
                value={settings.availabilityStatus}
                onChange={(e) => setSettings({ ...settings, availabilityStatus: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">Footer Text</label>
              <input
                type="text"
                value={settings.footerText}
                onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-text-muted">GitHub URL</label>
                <input
                  type="url"
                  value={settings.githubUrl}
                  onChange={(e) => setSettings({ ...settings, githubUrl: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted">LinkedIn URL</label>
                <input
                  type="url"
                  value={settings.linkedinUrl}
                  onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted">Contact Email</label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-3">
            <h2 className="text-base font-semibold text-text-primary">Feature Toggles</h2>

            <label className="flex items-center gap-3 text-sm text-text-primary">
              <input
                type="checkbox"
                checked={settings.showLightModeToggle}
                onChange={(e) =>
                  setSettings({ ...settings, showLightModeToggle: e.target.checked })
                }
                className="h-4 w-4 accent-accent-primary"
              />
              <span>Show Light/Dark Mode Toggle in Navigation</span>
            </label>

            <label className="flex items-center gap-3 text-sm text-text-primary">
              <input
                type="checkbox"
                checked={settings.showBlogSection}
                onChange={(e) => setSettings({ ...settings, showBlogSection: e.target.checked })}
                className="h-4 w-4 accent-accent-primary"
              />
              <span>Enable Public Blog Section</span>
            </label>

            <label className="flex items-center gap-3 text-sm text-text-primary">
              <input
                type="checkbox"
                checked={settings.showTimelineSection}
                onChange={(e) =>
                  setSettings({ ...settings, showTimelineSection: e.target.checked })
                }
                className="h-4 w-4 accent-accent-primary"
              />
              <span>Show Experience & Education Timeline</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-slate-950 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving Settings...' : 'Save Website Settings'}</span>
          </button>
        </form>
      )}
    </AdminLayout>
  );
}
