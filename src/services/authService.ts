import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signInWithCredential,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';

export interface UserData {
  fullName: string;
  nic: string;
  email: string;
  createdAt: any;
  updatedAt: any;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
  needsProfileCompletion?: boolean;
}

class AuthService {
  // Email/Password Signup
  async signUpWithEmail(
    email: string, 
    password: string, 
    fullName: string, 
    nic: string
  ): Promise<AuthResult> {
    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save user data to Firestore
      const userData: UserData = {
        fullName,
        nic,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(doc(db, 'users', user.uid), userData);

      return { success: true, user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Email/Password Login
  async signInWithEmail(email: string, password: string): Promise<AuthResult> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Google Sign-In
  async signInWithGoogle(googleCredential: any): Promise<AuthResult> {
    try {
      const credential = GoogleAuthProvider.credential(googleCredential.idToken);
      const userCredential = await signInWithCredential(auth, credential);
      const user = userCredential.user;

      // Check if user document exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists()) {
        // User needs to complete profile
        return { 
          success: true, 
          user, 
          needsProfileCompletion: true 
        };
      }

      return { success: true, user };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Complete Profile for Google Users
  async completeGoogleProfile(
    uid: string,
    fullName: string,
    nic: string,
    email: string
  ): Promise<AuthResult> {
    try {
      const userData: UserData = {
        fullName,
        nic,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(doc(db, 'users', uid), userData);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Get User Data
  async getUserData(uid: string): Promise<UserData | null> {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data() as UserData;
      }
      return null;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  }

  // Sign Out
  async signOut(): Promise<{ success: boolean; error?: string }> {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Get Current User
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Auth State Observer
  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  }
}

export default new AuthService();