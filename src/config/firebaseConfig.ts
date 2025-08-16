// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import Config from 'react-native-config';

// Your web app's Firebase configuration
// Configuration loaded from environment variables
const firebaseConfig = {
  apiKey: Config.FIREBASE_API_KEY,
  authDomain: Config.FIREBASE_AUTH_DOMAIN,
  projectId: Config.FIREBASE_PROJECT_ID,
  storageBucket: Config.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: Config.FIREBASE_MESSAGING_SENDER_ID,
  appId: Config.FIREBASE_APP_ID,
  measurementId: Config.FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
// Analytics is not supported in React Native; guard to avoid runtime errors
let analytics = null;
try {
  // Only attempt analytics in web-like environments
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (_) {
  analytics = null;
}
const auth = getAuth(app);
const db = getFirestore(app);
// Only initialize storage when uploads are enabled
const uploadsEnabled = Config.UPLOADS_ENABLED === 'true';
const storage = uploadsEnabled ? getStorage(app) : null;

export { app, analytics, auth, db, storage };