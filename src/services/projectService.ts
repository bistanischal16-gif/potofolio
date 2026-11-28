import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { DEFAULT_PROJECTS } from '@/config/defaultData';
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { ProjectItem, PublishStatus } from '@/types';
import { slugify } from '@/utils/slugify';
import { timestampToIso } from './firestoreHelpers';

const COLLECTION = 'projects';

function mapProject(id: string, data: Record<string, unknown>): ProjectItem {
  return {
    id,
    title: String(data.title ?? ''),
    slug: String(data.slug ?? id),
    category: String(data.category ?? 'Web Development'),
    shortDescription: String(data.shortDescription ?? ''),
    fullDescription: String(data.fullDescription ?? ''),
    technologies: Array.isArray(data.technologies) ? data.technologies.map(String) : [],
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    coverImageUrl: String(data.coverImageUrl ?? ''),
    githubUrl: String(data.githubUrl ?? ''),
    liveDemoUrl: String(data.liveDemoUrl ?? ''),
    featured: Boolean(data.featured),
    status: (data.status === 'draft' ? 'draft' : 'published') as PublishStatus,
    order: Number(data.order ?? 0),
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

export async function getPublishedProjects(): Promise<ProjectItem[]> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_PROJECTS;
  }

  try {
    const q = query(
      collection(db, COLLECTION),
      where('status', '==', 'published'),
      orderBy('order', 'asc')
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_PROJECTS;
    }
    return snap.docs.map((item) => mapProject(item.id, item.data()));
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getAllProjects(): Promise<ProjectItem[]> {
  if (!db || !isFirebaseConfigured) {
    return [];
  }

  const q = query(collection(db, COLLECTION), orderBy('order', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((item) => mapProject(item.id, item.data()));
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  if (!db || !isFirebaseConfigured) {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }

  try {
    const q = query(
      collection(db, COLLECTION),
      where('slug', '==', slug),
      where('status', '==', 'published'),
      limit(1)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const first = snap.docs[0];
      return mapProject(first.id, first.data());
    }
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  } catch {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function createProject(
  payload: Omit<ProjectItem, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  const cleanSlug = slugify(payload.slug || payload.title) || `project-${Date.now()}`;
  const ref = await addDoc(collection(db, COLLECTION), {
    ...payload,
    slug: cleanSlug,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateProject(
  id: string,
  payload: Partial<Omit<ProjectItem, 'id' | 'createdAt'>>
): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  const updates = { ...payload };
  if (updates.slug) {
    updates.slug = slugify(updates.slug);
  }
  await updateDoc(doc(db, COLLECTION, id), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProject(id: string): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
