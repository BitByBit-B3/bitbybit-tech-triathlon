// Jest setup file for configuring test environment

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/Feather', () => 'Icon');

// Mock Firebase config
jest.mock('./src/config/firebaseConfig', () => ({
  auth: {},
  db: {},
  storage: {},
}));

// Mock Firebase Auth
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(),
  onAuthStateChanged: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  sendPasswordResetEmail: jest.fn(),
  sendEmailVerification: jest.fn(),
  updatePassword: jest.fn(),
}));

// Mock Firebase Firestore
jest.mock('firebase/firestore', () => ({
  getFirestore: jest.fn(),
  collection: jest.fn(),
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn(),
  updateDoc: jest.fn(),
  deleteDoc: jest.fn(),
  query: jest.fn(),
  where: jest.fn(),
  getDocs: jest.fn(),
}));

// Mock Firebase Storage
jest.mock('firebase/storage', () => ({
  getStorage: jest.fn(),
  ref: jest.fn(),
  uploadBytes: jest.fn(),
  getDownloadURL: jest.fn(),
  deleteObject: jest.fn(),
}));

// Mock react-native-config
jest.mock('react-native-config', () => ({
  FIREBASE_API_KEY: 'mock-api-key',
  FIREBASE_AUTH_DOMAIN: 'mock-auth-domain',
  FIREBASE_PROJECT_ID: 'mock-project-id',
  FIREBASE_STORAGE_BUCKET: 'mock-storage-bucket',
  FIREBASE_MESSAGING_SENDER_ID: 'mock-sender-id',
  FIREBASE_APP_ID: 'mock-app-id',
}));

// Suppress console warnings in tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};
