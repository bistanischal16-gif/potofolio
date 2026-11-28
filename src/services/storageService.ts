import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { isFirebaseConfigured, storage } from '@/firebase/firebase';
import { validateCvFile, validateImageFile } from '@/utils/validators';

export type UploadCategory = 'profile' | 'cv' | 'projects' | 'blogs';

export function uploadAsset(
  category: UploadCategory,
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  if (!storage || !isFirebaseConfigured) {
    return Promise.reject(new Error('Firebase Storage is not configured.'));
  }

  const validationError = category === 'cv' ? validateCvFile(file) : validateImageFile(file);
  if (validationError) {
    return Promise.reject(new Error(validationError));
  }

  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectPath = `${category}/${Date.now()}-${sanitizedName}`;
  const storageRef = ref(storage, objectPath);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
    });

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (snapshot.totalBytes > 0 && onProgress) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (error) => reject(error),
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}
