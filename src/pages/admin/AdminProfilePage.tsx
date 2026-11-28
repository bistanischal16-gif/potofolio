import { CheckCircle2, Plus, Save, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { FileUploader } from '@/components/admin/FileUploader';
import { SeoHead } from '@/components/common/SeoHead';
import { LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useSiteData } from '@/context/SiteDataContext';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { getProfile, saveProfile } from '@/services/profileService';
import { ProfileData, TimelineEntry } from '@/types';

export function AdminProfilePage() {
  const { refreshSiteData } = useSiteData();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [typingTitlesText, setTypingTitlesText] = useState('');
  const [interestsText, setInterestsText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    getProfile()
      .then((data) => {
        setProfile(data);
        setTypingTitlesText(data.typingTitles.join('\n'));
        setInterestsText(data.interests.join(', '));
      })
      .catch((err) => setError(getReadableFirebaseError(err, 'Failed to load profile.')))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setError(null);
    setSuccess(null);
    setSaving(true);

    const updated: ProfileData = {
      ...profile,
      typingTitles: typingTitlesText
        .split('\n')
        .map((t) => t.trim())
        .filter(Boolean),
      interests: interestsText
        .split(',')
        .map((i) => i.trim())
        .filter(Boolean),
    };

    try {
      await saveProfile(updated);
      await refreshSiteData();
      setSuccess('Profile saved and live on your public portfolio.');
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to save profile.'));
    } finally {
      setSaving(false);
    }
  };

  const addTimelineEntry = () => {
    if (!profile) return;
    const entry: TimelineEntry = {
      id: `entry-${Date.now()}`,
      type: 'education',
      title: 'New Entry',
      organization: '',
      period: '',
      description: '',
      isPlaceholder: false,
    };
    setProfile({ ...profile, timeline: [...profile.timeline, entry] });
  };

  const updateTimelineEntry = (idx: number, patch: Partial<TimelineEntry>) => {
    if (!profile) return;
    const next = profile.timeline.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setProfile({ ...profile, timeline: next });
  };

  const removeTimelineEntry = (idx: number) => {
    if (!profile) return;
    setProfile({
      ...profile,
      timeline: profile.timeline.filter((_, i) => i !== idx),
    });
  };

  return (
    <AdminLayout
      title="Profile Settings"
      subtitle="Update personal details, biography, profile image, CV PDF, and timeline"
    >
      <SeoHead title="Profile Settings" noIndex />

      {loading || !profile ? (
        <LoadingSpinner label="Loading profile settings..." />
      ) : (
        <form onSubmit={handleSave} className="mx-auto max-w-4xl space-y-6">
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
            <h2 className="text-base font-semibold text-text-primary">Identity & Bio</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-text-muted">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-muted">
                  Professional Title
                </label>
                <input
                  type="text"
                  value={profile.professionalTitle}
                  onChange={(e) => setProfile({ ...profile, professionalTitle: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-muted">Location</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-text-muted">
                  Currently Exploring
                </label>
                <input
                  type="text"
                  value={profile.currentlyExploring}
                  onChange={(e) => setProfile({ ...profile, currentlyExploring: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Hero Typing Titles (one per line)
              </label>
              <textarea
                rows={3}
                value={typingTitlesText}
                onChange={(e) => setTypingTitlesText(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Hero Introduction
              </label>
              <textarea
                rows={3}
                value={profile.introduction}
                onChange={(e) => setProfile({ ...profile, introduction: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">Biography</label>
              <textarea
                rows={4}
                value={profile.biography}
                onChange={(e) => setProfile({ ...profile, biography: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Development Journey
              </label>
              <textarea
                rows={3}
                value={profile.developmentJourney}
                onChange={(e) => setProfile({ ...profile, developmentJourney: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-text-muted">
                Interests (comma separated)
              </label>
              <input
                type="text"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-5">
            <h2 className="text-base font-semibold text-text-primary">Media & Links</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <FileUploader
                category="profile"
                label="Profile Image"
                value={profile.profileImageUrl}
                onChange={(url) => setProfile({ ...profile, profileImageUrl: url })}
              />
              <FileUploader
                category="cv"
                label="CV / Resume (PDF)"
                accept="application/pdf"
                value={profile.cvUrl}
                onChange={(url) => setProfile({ ...profile, cvUrl: url })}
                helperText="Upload PDF up to 10 MB."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-text-muted">GitHub URL</label>
                <input
                  type="url"
                  value={profile.githubUrl}
                  onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted">LinkedIn URL</label>
                <input
                  type="url"
                  value={profile.linkedinUrl}
                  onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-muted">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-text-primary">
                  Experience & Education Timeline
                </h2>
                <p className="text-xs text-text-muted">
                  Edit or replace placeholder entries with your actual education and experience.
                </p>
              </div>
              <button
                type="button"
                onClick={addTimelineEntry}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary hover:border-accent-primary/40"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Entry</span>
              </button>
            </div>

            <div className="space-y-4">
              {profile.timeline.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <select
                        value={entry.type}
                        onChange={(e) =>
                          updateTimelineEntry(idx, {
                            type: e.target.value as 'education' | 'experience',
                          })
                        }
                        className="rounded-lg border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs text-text-primary"
                      >
                        <option value="education">Education</option>
                        <option value="experience">Experience</option>
                      </select>

                      <label className="flex items-center gap-1.5 text-xs text-text-muted">
                        <input
                          type="checkbox"
                          checked={Boolean(entry.isPlaceholder)}
                          onChange={(e) =>
                            updateTimelineEntry(idx, { isPlaceholder: e.target.checked })
                          }
                          className="accent-accent-primary"
                        />
                        <span>Placeholder badge</span>
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeTimelineEntry(idx)}
                      className="text-red-400 hover:text-red-300"
                      aria-label="Remove timeline entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={entry.title}
                      onChange={(e) => updateTimelineEntry(idx, { title: e.target.value })}
                      placeholder="Title"
                      className="rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary"
                    />
                    <input
                      type="text"
                      value={entry.organization}
                      onChange={(e) => updateTimelineEntry(idx, { organization: e.target.value })}
                      placeholder="Organization / Institution"
                      className="rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary"
                    />
                    <input
                      type="text"
                      value={entry.period}
                      onChange={(e) => updateTimelineEntry(idx, { period: e.target.value })}
                      placeholder="Period (e.g. 2024 - Present)"
                      className="rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={entry.description}
                    onChange={(e) => updateTimelineEntry(idx, { description: e.target.value })}
                    placeholder="Description"
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-slate-950 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving Profile...' : 'Save Profile Settings'}</span>
          </button>
        </form>
      )}
    </AdminLayout>
  );
}
