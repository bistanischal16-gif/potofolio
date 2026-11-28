import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { DEFAULT_PROFILE } from '@/config/defaultData';
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { ProfileData } from '@/types';
import { timestampToIso } from './firestoreHelpers';

const PROFILE_DOC = 'profile/main';

export async function getProfile(): Promise<ProfileData> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_PROFILE;
  }

  try {
    const snap = await getDoc(doc(db, PROFILE_DOC));
    if (!snap.exists()) {
      return DEFAULT_PROFILE;
    }

    const data = snap.data();
    return {
      ...DEFAULT_PROFILE,
      ...data,
      typingTitles: Array.isArray(data.typingTitles) && data.typingTitles.length > 0
        ? data.typingTitles
        : DEFAULT_PROFILE.typingTitles,
      interests: Array.isArray(data.interests) ? data.interests : DEFAULT_PROFILE.interests,
      timeline: Array.isArray(data.timeline) ? data.timeline : DEFAULT_PROFILE.timeline,
      updatedAt: timestampToIso(data.updatedAt),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function saveProfile(profile: ProfileData): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured. Configure .env before saving profile changes.');
  }

  const { updatedAt: _omit, ...rest } = profile;
  await setDoc(
    doc(db, PROFILE_DOC),
    {
      ...rest,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
