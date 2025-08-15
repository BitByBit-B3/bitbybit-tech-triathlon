import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithCredential,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';

// User profile structure
const createUserProfile = (uid: string, userData: any) => ({
  uid,
  fullName: userData.fullName,
  nic: userData.nic,
  email: userData.email,
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp()
});

// Types
export interface UserData {
  uid: string;
  fullName: string;
  nic: string;
  email: string;
  createdAt: any;
  updatedAt: any;
}

export interface AuthResult {
  success: boolean;
  user?: any;
  error?: string;
  needsProfileCompletion?: boolean;
}

// 1. Signup Flow (Email/Password only)
export const signUpWithEmail = async (userData: any): Promise<AuthResult> => {
  try {
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );

    const { user } = userCredential;

    // Store additional user data in Firestore (NO PASSWORD)
    const userProfile = createUserProfile(user.uid, userData);
    await setDoc(doc(db, 'users', user.uid), userProfile);

    return {
      success: true,
      user: {
        uid: user.uid,
        email: user.email,
        ...userProfile
      }
    };
  } catch (error: any) {
    console.error('Signup error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 2. Login Flow (Email/Password)
export const signInWithEmail = async (email: string, password: string): Promise<AuthResult> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const { user } = userCredential;

    // Get user profile from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (userDoc.exists()) {
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          ...userDoc.data()
        }
      };
    } else {
      // User doesn't exist in Firestore - redirect to signup
      return {
        success: false,
        error: 'Please sign up first'
      };
    }
  } catch (error: any) {
    console.error('Signin error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 3. Login Flow (Google)
export const signInWithGoogle = async (idToken: string): Promise<AuthResult> => {
  try {
    // Create credential from Google ID token
    const credential = GoogleAuthProvider.credential(idToken);
    
    // Sign in with credential
    const userCredential = await signInWithCredential(auth, credential);
    const { user } = userCredential;

    // Check if user profile exists in Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (userDoc.exists()) {
      // User profile exists, login successful
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email,
          ...userDoc.data()
        },
        needsProfileCompletion: false
      };
    } else {
      // User profile doesn't exist, needs to complete profile
      return {
        success: true,
        user: {
          uid: user.uid,
          email: user.email
        },
        needsProfileCompletion: true
      };
    }
  } catch (error: any) {
    console.error('Google signin error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 4. Complete Profile Flow (For New Google Accounts)
export const completeGoogleProfile = async (uid: string, profileData: any): Promise<AuthResult> => {
  try {
    const userProfile = createUserProfile(uid, profileData);
    await setDoc(doc(db, 'users', uid), userProfile);

    return {
      success: true,
      user: {
        uid,
        email: profileData.email,
        ...userProfile
      }
    };
  } catch (error: any) {
    console.error('Complete profile error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Sign out
export const signOutUser = async (): Promise<{ success: boolean; error?: string }> => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    console.error('Signout error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get current user
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

// Listen to auth state changes
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Get user profile from Firestore
export const getUserProfile = async (uid: string): Promise<{ success: boolean; user?: any; error?: string }> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return {
        success: true,
        user: userDoc.data()
      };
    } else {
      return {
        success: false,
        error: 'User profile not found'
      };
    }
  } catch (error: any) {
    console.error('Get user profile error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Legacy class-based service for backward compatibility
class AuthService {
  async signUpWithEmail(email: string, password: string, fullName: string, nic: string) {
    return signUpWithEmail({ email, password, fullName, nic });
  }

  async signInWithEmail(email: string, password: string) {
    return signInWithEmail(email, password);
  }

  async signInWithGoogle(googleCredential: any) {
    return signInWithGoogle(googleCredential.idToken);
  }

  async completeGoogleProfile(uid: string, fullName: string, nic: string, email: string) {
    return completeGoogleProfile(uid, { fullName, nic, email });
  }

  async getUserData(uid: string) {
    const result = await getUserProfile(uid);
    return result.success ? result.user : null;
  }

  async signOut() {
    return signOutUser();
  }

  getCurrentUser() {
    return getCurrentUser();
  }

  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChange(callback);
  }
}

export default new AuthService();