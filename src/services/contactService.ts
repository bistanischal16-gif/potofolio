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
import { db, isFirebaseConfigured } from '@/firebase/firebase';
import { ContactMessage, ContactMessageStatus } from '@/types';
import { validateContactForm } from '@/utils/validators';
import { timestampToIso } from './firestoreHelpers';

const COLLECTION = 'contactMessages';

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<string> {
  const validation = validateContactForm(payload);
  if (!validation.valid) {
    const firstError = Object.values(validation.errors)[0] || 'Invalid form submission.';
    throw new Error(firstError);
  }

  if (!db || !isFirebaseConfigured) {
    throw new Error(
      'Contact form database is not connected yet. Configure Firebase in .env to receive submissions.'
    );
  }

  const ref = await addDoc(collection(db, COLLECTION), {
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    status: 'unread' as ContactMessageStatus,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (!db || !isFirebaseConfigured) {
    return [];
  }
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((item) => {
    const data = item.data();
    return {
      id: item.id,
      name: String(data.name ?? ''),
      email: String(data.email ?? ''),
      subject: String(data.subject ?? ''),
      message: String(data.message ?? ''),
      status: (data.status ?? 'unread') as ContactMessageStatus,
      createdAt: timestampToIso(data.createdAt) ?? new Date().toISOString(),
    };
  });
}

export async function updateMessageStatus(id: string, status: ContactMessageStatus): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await updateDoc(doc(db, COLLECTION, id), { status });
}

export async function deleteContactMessage(id: string): Promise<void> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
