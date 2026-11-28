import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { DEFAULT_SKILLS } from '@/config/defaultData';
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { SkillItem } from '@/types';
import { timestampToIso } from './firestoreHelpers';

const COLLECTION = 'skills';

export async function getSkills(): Promise<SkillItem[]> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_SKILLS;
  }

  try {
    const q = query(collection(db, COLLECTION), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_SKILLS;
    }
    return snap.docs.map((item) => {
      const data = item.data();
      return {
        id: item.id,
        name: String(data.name ?? ''),
        category: String(data.category ?? 'Tools'),
        iconName: String(data.iconName ?? 'Code2'),
        order: Number(data.order ?? 0),
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
      };
    });
  } catch {
    return DEFAULT_SKILLS;
  }
}

export async function createSkill(payload: Omit<SkillItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  const ref = await addDoc(collection(db, COLLECTION), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateSkill(id: string, payload: Partial<Omit<SkillItem, 'id'>>): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await updateDoc(doc(db, COLLECTION, id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteSkill(id: string): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
