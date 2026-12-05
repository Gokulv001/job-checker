import { getApps, initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  inMemoryPersistence,
  initializeAuth,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

let cachedAuthPromise = null;

function readBuildEnvConfig() {
  const apiKey = (import.meta.env.VITE_FIREBASE_API_KEY || '').trim();
  const authDomain = (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '').trim();
  const projectId = (import.meta.env.VITE_FIREBASE_PROJECT_ID || '').trim();
  const storageBucket = (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '').trim();
  const messagingSenderId = (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '').trim();
  const appId = (import.meta.env.VITE_FIREBASE_APP_ID || '').trim();

  const isPlaceholder = (val) => !val || val.startsWith('your_');
  const configured = !isPlaceholder(apiKey) && !isPlaceholder(authDomain) && !isPlaceholder(projectId);

  return {
    configured,
    config: {
      apiKey,
      authDomain,
      projectId,
      ...(storageBucket ? { storageBucket } : {}),
      ...(messagingSenderId ? { messagingSenderId } : {}),
      ...(appId ? { appId } : {}),
    },
  };
}

export async function getFirebaseConfigStatus() {
  try {
    const res = await fetch('/api/auth/config');
    if (res.ok) {
      const data = await res.json();
      if (data?.configured) {
        return data;
      }
    }
  } catch {
    // Fall back to Vite build-time env vars
  }

  return readBuildEnvConfig();
}

async function getFirebaseAuthInstance() {
  if (!cachedAuthPromise) {
    cachedAuthPromise = (async () => {
      const { configured, config } = await getFirebaseConfigStatus();
      if (!configured) {
        cachedAuthPromise = null;
        throw new Error(
          'Firebase is not configured yet. Add VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, and VITE_FIREBASE_PROJECT_ID to your .env file.'
        );
      }

      const app = getApps().length > 0 ? getApps()[0] : initializeApp(config);
      // Use in-memory persistence so Firebase never writes to browser localStorage/IndexedDB
      return initializeAuth(app, {
        persistence: inMemoryPersistence,
      });
    })();
  }
  return cachedAuthPromise;
}

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  const serverMsg = String(err?.customData?._tokenResponse?.error?.message || '');

  if (code === 'auth/user-not-found' || serverMsg.includes('EMAIL_NOT_FOUND')) {
    return 'User not found.';
  }
  if (code === 'auth/wrong-password' || serverMsg.includes('INVALID_PASSWORD')) {
    return 'Wrong password.';
  }

  switch (code) {
    case 'auth/invalid-email':
      return 'Invalid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/invalid-credential':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is disabled in your Firebase Console. Enable it under Authentication → Sign-in method.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Firebase. Check your internet connection.';
    case 'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
    case 'auth/invalid-api-key':
      return 'Invalid Firebase API key in .env. Please verify VITE_FIREBASE_API_KEY.';
    default:
      return err?.message || 'Authentication failed. Please try again.';
  }
}

function formatUser(user, fallbackName = '') {
  const email = user?.email || '';
  const displayName = user?.displayName || fallbackName || email.split('@')[0] || 'User';
  return {
    uid: user?.uid || '',
    name: displayName,
    email,
    role: 'Job Seeker',
  };
}

export async function loginWithFirebase({ email, password }) {
  try {
    const auth = await getFirebaseAuthInstance();
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return formatUser(credential.user);
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function registerWithFirebase({ name, email, password }) {
  try {
    const auth = await getFirebaseAuthInstance();
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const trimmedName = name.trim();
    if (trimmedName) {
      await updateProfile(credential.user, { displayName: trimmedName });
    }
    return formatUser(credential.user, trimmedName);
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function sendPasswordResetWithFirebase(email) {
  try {
    const auth = await getFirebaseAuthInstance();
    await sendPasswordResetEmail(auth, email.trim());
  } catch (err) {
    throw new Error(mapFirebaseAuthError(err));
  }
}

export async function logoutFromFirebase() {
  try {
    if (!cachedAuthPromise) return;
    const auth = await cachedAuthPromise;
    await signOut(auth);
  } catch {
    // Ignore sign-out errors on reset
  }
}

