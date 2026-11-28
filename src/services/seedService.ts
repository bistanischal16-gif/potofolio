import { doc, getDoc, getDocs, collection, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SETTINGS,
  DEFAULT_SKILLS,
} from '@/config/defaultData';
import { db, isFirebaseConfigured } from '@/firebase/firebase';

export async function seedInitialPortfolioData(): Promise<{
  seededProfile: boolean;
  seededSettings: boolean;
  seededSkills: number;
  seededProjects: number;
}> {
  if (!db || !isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }

  let seededProfile = false;
  let seededSettings = false;
  let seededSkills = 0;
  let seededProjects = 0;

  const profileRef = doc(db, 'profile', 'main');
  if (!(await getDoc(profileRef)).exists()) {
    await setDoc(profileRef, { ...DEFAULT_PROFILE, updatedAt: serverTimestamp() });
    seededProfile = true;
  }

  const settingsRef = doc(db, 'settings', 'site');
  if (!(await getDoc(settingsRef)).exists()) {
    await setDoc(settingsRef, { ...DEFAULT_SETTINGS, updatedAt: serverTimestamp() });
    seededSettings = true;
  }

  const existingSkills = await getDocs(collection(db, 'skills'));
  if (existingSkills.empty) {
    for (const skill of DEFAULT_SKILLS) {
      const { id, ...rest } = skill;
      await setDoc(doc(db, 'skills', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededSkills += 1;
    }
  }

  const existingProjects = await getDocs(collection(db, 'projects'));
  if (existingProjects.empty) {
    for (const project of DEFAULT_PROJECTS) {
      const { id, ...rest } = project;
      await setDoc(doc(db, 'projects', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seededProjects += 1;
    }
  }

  return { seededProfile, seededSettings, seededSkills, seededProjects };
}
