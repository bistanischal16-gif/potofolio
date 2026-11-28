import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { DEFAULT_SETTINGS } from '@/config/defaultData';
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { WebsiteSettings } from '@/types';
import { timestampToIso } from './firestoreHelpers';

const SETTINGS_DOC = 'settings/site';

export async function getSettings(): Promise<WebsiteSettings> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_SETTINGS;
  }

  try {
    const snap = await getDoc(doc(db, SETTINGS_DOC));
    if (!snap.exists()) {
      return DEFAULT_SETTINGS;
    }
    const data = snap.data();
    return {
      ...DEFAULT_SETTINGS,
      ...data,
      updatedAt: timestampToIso(data.updatedAt),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: WebsiteSettings): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  const { updatedAt: _omit, ...rest } = settings;
  await setDoc(
    doc(db, SETTINGS_DOC),
    {
      ...rest,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
