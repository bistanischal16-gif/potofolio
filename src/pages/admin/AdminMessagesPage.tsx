import { Archive, Check, Mail, MailOpen, Reply, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ConfirmModal } from '@/components/admin/ConfirmModal';
import { SeoHead } from '@/components/common/SeoHead';
import { EmptyState, LoadingSpinner } from '@/components/common/StateFeedback';
import { AdminLayout } from '@/components/layout/AdminLayout';
import {
  deleteContactMessage,
  getContactMessages,
  updateMessageStatus,
} from '@/services/contactService';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { ContactMessage, ContactMessageStatus } from '@/types';
import { formatDisplayDate } from '@/utils/dateFormat';

export function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | ContactMessageStatus>('all');
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getContactMessages();
      setMessages(list);
      if (selected) {
        const refreshed = list.find((m) => m.id === selected.id) ?? null;
        setSelected(refreshed);
      }
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to load messages.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMessages();
  }, []);

  const handleStatusChange = async (msg: ContactMessage, status: ContactMessageStatus) => {
    try {
      await updateMessageStatus(msg.id, status);
      await loadMessages();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to update message status.'));
    }
  };

  const handleSelectMessage = async (msg: ContactMessage) => {
    setSelected(msg);
    if (msg.status === 'unread') {
      await handleStatusChange(msg, 'read');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteContactMessage(deleteTarget.id);
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      await loadMessages();
    } catch (err) {
      setError(getReadableFirebaseError(err, 'Failed to delete message.'));
    } finally {
      setDeleting(false);
    }
  };

  const filtered = messages.filter((m) => filter === 'all' || m.status === filter);

  return (
    <AdminLayout
      title="Contact Messages"
      subtitle="Submissions received from your portfolio contact form"
    >
      <SeoHead title="Contact Messages" noIndex />

      <div className="mb-6 flex flex-wrap gap-2">
        {(['all', 'unread', 'read', 'archived'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === tab
                ? 'bg-accent-primary text-slate-950'
                : 'border border-border-subtle bg-bg-secondary text-text-muted hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading contact messages..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No messages here"
          description="Contact form submissions from visitors will show up in this inbox."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {filtered.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() => void handleSelectMessage(msg)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                  selected?.id === msg.id
                    ? 'border-accent-primary bg-bg-secondary'
                    : 'border-border-subtle bg-bg-secondary/70 hover:border-accent-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-text-primary">
                    {msg.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                      msg.status === 'unread'
                        ? 'bg-accent-primary/15 text-accent-primary'
                        : 'bg-bg-primary text-text-muted'
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-text-muted">{msg.subject}</p>
                <p className="mt-1 text-[11px] text-text-muted/70">
                  {formatDisplayDate(msg.createdAt)}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            {selected ? (
              <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-text-primary">{selected.subject}</h2>
                    <p className="mt-1 text-xs text-text-muted">
                      From <span className="text-text-primary">{selected.name}</span> ({selected.email})
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-text-muted">
                      {formatDisplayDate(selected.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-accent-primary px-3 py-1.5 text-xs font-semibold text-slate-950"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      <span>Reply</span>
                    </a>
                    {selected.status !== 'read' && (
                      <button
                        type="button"
                        onClick={() => void handleStatusChange(selected, 'read')}
                        className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs text-text-primary"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Mark Read</span>
                      </button>
                    )}
                    {selected.status !== 'archived' && (
                      <button
                        type="button"
                        onClick={() => void handleStatusChange(selected, 'archived')}
                        className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs text-text-muted"
                      >
                        <Archive className="h-3.5 w-3.5" />
                        <span>Archive</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selected)}
                      aria-label="Delete message"
                      className="rounded-xl border border-red-500/30 bg-red-500/10 p-1.5 text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                  {selected.message}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={MailOpen}
                title="Select a message"
                description="Choose a message from the list to read its full content."
              />
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Message"
        description={`Delete message from "${deleteTarget?.name}" permanently?`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
}
