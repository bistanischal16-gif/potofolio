import { FileText, Loader2, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { getReadableFirebaseError } from '@/services/firebaseErrors';
import { uploadAsset, UploadCategory } from '@/services/storageService';

interface FileUploaderProps {
  category: UploadCategory;
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  helperText?: string;
}

export function FileUploader({
  category,
  label,
  value,
  onChange,
  accept = 'image/*',
  helperText,
}: FileUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    setProgress(0);

    try {
      const url = await uploadAsset(category, file, setProgress);
      onChange(url);
    } catch (err) {
      setError(getReadableFirebaseError(err, 'File upload failed.'));
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const isPdf = category === 'cv';

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-medium text-text-muted">{label}</label>

      {value && !isPdf && (
        <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-bg-primary">
          <img src={value} alt={label} className="max-h-48 w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Remove image"
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-bg-primary/90 text-red-400 hover:bg-red-500 hover:text-white"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      {value && isPdf && (
        <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-xs">
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-accent-primary hover:underline"
          >
            <FileText className="h-4 w-4" />
            <span>View Uploaded CV PDF</span>
          </a>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-red-400 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste URL or upload a file..."
          className="flex-1 rounded-xl border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
        />

        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-subtle bg-bg-tertiary px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent-primary/50">
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-accent-primary" />
              <span>{progress}%</span>
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 text-accent-primary" />
              <span>Upload {isPdf ? 'PDF' : 'Image'}</span>
            </>
          )}
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {helperText && <p className="text-[11px] text-text-muted">{helperText}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
