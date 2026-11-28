import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { BlogPost, PublishStatus } from '@/types';
import { calculateReadingTime } from '@/utils/readingTime';
import { slugify } from '@/utils/slugify';
import { timestampToIso } from './firestoreHelpers';

const COLLECTION = 'blogs';

function mapBlog(id: string, data: Record<string, unknown>): BlogPost {
  const content = String(data.content ?? '');
  return {
    id,
    title: String(data.title ?? ''),
    slug: String(data.slug ?? id),
    excerpt: String(data.excerpt ?? ''),
    content,
    coverImageUrl: String(data.coverImageUrl ?? ''),
    category: String(data.category ?? 'General'),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    status: (data.status === 'published' ? 'published' : 'draft') as PublishStatus,
    readingTimeMinutes: Number(data.readingTimeMinutes || calculateReadingTime(content)),
    seoTitle: String(data.seoTitle ?? data.title ?? ''),
    seoDescription: String(data.seoDescription ?? data.excerpt ?? ''),
    publishedAt: timestampToIso(data.publishedAt),
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

export interface BlogListResult {
  posts: BlogPost[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: string[];
}

export async function getPublishedBlogs(options?: {
  page?: number;
  pageSize?: number;
  category?: string;
  search?: string;
}): Promise<BlogListResult> {
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.max(1, options?.pageSize ?? 6);
  const category = options?.category?.trim() ?? '';
  const search = options?.search?.trim().toLowerCase() ?? '';

  if (!db || !isFirebaseConfigured) {
    return { posts: [], total: 0, page, pageSize, totalPages: 1, categories: [] };
  }

  const q = query(
    collection(db, COLLECTION),
    where('status', '==', 'published'),
    orderBy('publishedAt', 'desc')
  );
  const snap = await getDocs(q);
  const allPublished = snap.docs.map((item) => mapBlog(item.id, item.data()));

  const categories = Array.from(new Set(allPublished.map((b) => b.category).filter(Boolean)));

  const filtered = allPublished.filter((post) => {
    const matchesCategory = !category || category === 'All' || post.category === category;
    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search) ||
      post.excerpt.toLowerCase().includes(search) ||
      post.tags.some((t) => t.toLowerCase().includes(search));
    return matchesCategory && matchesSearch;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    posts: filtered.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
    categories,
  };
}

export async function getAllBlogs(): Promise<BlogPost[]> {
  if (!db || !isFirebaseConfigured) {
    return [];
  }
  const q = query(collection(db, COLLECTION), orderBy('updatedAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((item) => mapBlog(item.id, item.data()));
}

export async function getBlogById(id: string): Promise<BlogPost | null> {
  if (!db || !isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, COLLECTION, id));
  if (!snap.exists()) return null;
  return mapBlog(snap.id, snap.data());
}

export async function getPublishedBlogBySlug(slug: string): Promise<{
  post: BlogPost | null;
  related: BlogPost[];
}> {
  if (!db || !isFirebaseConfigured) {
    return { post: null, related: [] };
  }

  const q = query(
    collection(db, COLLECTION),
    where('slug', '==', slug),
    where('status', '==', 'published'),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) {
    return { post: null, related: [] };
  }

  const post = mapBlog(snap.docs[0].id, snap.docs[0].data());

  const relatedQuery = query(
    collection(db, COLLECTION),
    where('status', '==', 'published'),
    orderBy('publishedAt', 'desc'),
    limit(10)
  );
  const relatedSnap = await getDocs(relatedQuery);
  const related = relatedSnap.docs
    .map((d) => mapBlog(d.id, d.data()))
    .filter((candidate) => candidate.id !== post.id)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 1 : 0;
      const bMatch = b.category === post.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  return { post, related };
}

export async function createBlog(
  payload: Omit<BlogPost, 'id' | 'readingTimeMinutes' | 'createdAt' | 'updatedAt' | 'publishedAt'>
): Promise<string> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }

  const cleanSlug = slugify(payload.slug || payload.title) || `post-${Date.now()}`;
  const readingTimeMinutes = calculateReadingTime(payload.content);

  const ref = await addDoc(collection(db, COLLECTION), {
    ...payload,
    slug: cleanSlug,
    readingTimeMinutes,
    publishedAt: payload.status === 'published' ? serverTimestamp() : null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateBlog(
  id: string,
  payload: Partial<Omit<BlogPost, 'id' | 'createdAt'>>,
  hadPublishedAt?: boolean
): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }

  const updates: Record<string, unknown> = {
    ...payload,
    updatedAt: serverTimestamp(),
  };

  if (payload.slug) {
    updates.slug = slugify(payload.slug);
  }
  if (typeof payload.content === 'string') {
    updates.readingTimeMinutes = calculateReadingTime(payload.content);
  }
  if (payload.status === 'published' && !hadPublishedAt) {
    updates.publishedAt = serverTimestamp();
  }

  await updateDoc(doc(db, COLLECTION, id), updates);
}

export async function deleteBlog(id: string): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
