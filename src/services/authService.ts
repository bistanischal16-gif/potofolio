import { signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/firebase/firebase';

export async function verifyAdminUser(user: User | null): Promise<boolean> {
  if (!user || !isFirebaseConfigured) return false;

  try {
    // 1. Check Firebase Auth Custom Claims first (if configured via Admin SDK)
    const tokenResult = await user.getIdTokenResult();
    if (tokenResult.claims?.admin === true) {
      return true;
    }

    // 2. Fallback to Firestore users/{uid} allowlist role check
    if (db) {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists() && userDoc.data()?.role === 'admin') {
        return true;
      }
    }
  } catch {
    return false;
  }

  return false;
}

export async function loginAdmin(email: string, password: string): Promise<User> {
  if (!auth || !isFirebaseConfigured) {
    throw new Error('Firebase Authentication is not configured. Add your Firebase keys to .env first.');
  }

  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  const isAdmin = await verifyAdminUser(credential.user);

  if (!isAdmin) {
    await signOut(auth);
    throw new Error('Access denied. This account does not have administrator privileges.');
  }

  return credential.user;
}

export async function logoutAdmin(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}
