import { CheckCircle2, Edit3, Plus, Trash2, Wrench, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ConfirmModal } from '@/components/admin/ConfirmModal';
import { SeoHead } from '@/components/common/SeoHead';
import { AVAILABLE_SKILL_ICONS, SkillIcon } from '@/components/common/SkillIcon';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useSiteData } from '@/context/SiteDataContext';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { createSkill, deleteSkill, getSkills, updateSkill } from '@/services/skillService';
import { SkillItem } from '@/types';

export function AdminSkillsPage() {
  const { refreshSiteData } = useSiteData();
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [iconName, setIconName] = useState('Code2');
  const [order, setOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<SkillItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const list = await getSkills();
      setSkills(list);
      setOrder(list.length + 1);
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to load skills.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSkills();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setCategory('Frontend');
    setIconName('Code2');
    setOrder(skills.length + 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name.trim()) {
      setError('Skill name is required.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateSkill(editingId, {
          name: name.trim(),
          category: category.trim(),
          iconName,
          order: Number(order) || 1,
        });
        setSuccess('Skill updated.');
      } else {
        await createSkill({
          name: name.trim(),
          category: category.trim(),
          iconName,
          order: Number(order) || 1,
        });
        setSuccess('Skill added.');
      }
      resetForm();
      await loadSkills();
      await refreshSiteData();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to save skill.'));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (skill: SkillItem) => {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setIconName(skill.iconName);
    setOrder(skill.order);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteSkill(deleteTarget.id);
      setDeleteTarget(null);
      await loadSkills();
      await refreshSiteData();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to delete skill.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Manage Skills"
      subtitle="Organize technical skills by category without arbitrary percentages"
    >
      <SeoHead title="Manage Skills" noIndex />

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-border-subtle bg-bg-secondary p-6 lg:col-span-4 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              {editingId ? 'Edit Skill' : 'Add Skill'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-text-muted hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted">Skill Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. React"
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-muted">Category</label>
            <input
              type="text"
              list="skill-categories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
            />
            <datalist id="skill-categories">
              <option value="Frontend" />
              <option value="Programming" />
              <option value="Tools" />
              <option value="Backend" />
            </datalist>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-muted">Icon</label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              >
                {AVAILABLE_SKILL_ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-muted">Order</label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-primary px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            <span>{saving ? 'Saving...' : editingId ? 'Update Skill' : 'Add Skill'}</span>
          </button>
        </form>

        <div className="lg:col-span-8">
          {loading ? (
            <LoadingSpinner label="Loading skills..." />
          ) : skills.length === 0 ? (
            <EmptyState
              icon={Wrench}
              title="No skills added"
              description="Add skills using the form on the left."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between rounded-2xl border border-border-subtle bg-bg-secondary p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary">
                      <SkillIcon name={skill.iconName} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{skill.name}</p>
                      <p className="font-mono text-[11px] text-text-muted">
                        {skill.category} · #{skill.order}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleEdit(skill)}
                      aria-label={`Edit ${skill.name}`}
                      className="rounded-lg border border-border-subtle bg-bg-primary p-2 text-text-muted hover:text-accent-primary"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(skill)}
                      aria-label={`Delete ${skill.name}`}
                      className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Skill"
        description={`Remove "${deleteTarget?.name}" from your portfolio?`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
