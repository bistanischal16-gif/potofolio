import { FirebaseError } from 'firebase/app';

export function getReadableFirebaseError(error: unknown, fallback = 'An unexpected error occurred.'): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please wait a few minutes and try again.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection and try again.';
      case 'permission-denied':
      case 'storage/unauthorized':
        return 'Permission denied. Administrator privileges are required for this action.';
      case 'unavailable':
        return 'Database service is temporarily unavailable. Please try again shortly.';
      default:
        return error.message || fallback;
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
