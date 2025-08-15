import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithCredential,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';

// User profile structure
const createUserProfile = (uid, userData) => ({
  uid,
  fullName: userData.fullName,
  nic: userData.nic,
  email: userData.email,
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp()
});

// 1. Signup Flow (Email/Password only)
export const signUpWithEmail = async (userData) => {
  try {
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );

    const { user } = userCredential;

    // Store additional user data in Firestore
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
  } catch (error) {
    console.error('Signup error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 2. Login Flow (Email/Password)
export const signInWithEmail = async (email, password) => {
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
      // This shouldn't happen for email/password users, but handle it
      return {
        success: false,
        error: 'User profile not found'
      };
    }
  } catch (error) {
    console.error('Signin error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 2. Login Flow (Google)
export const signInWithGoogle = async (idToken) => {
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
  } catch (error) {
    console.error('Google signin error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// 3. Complete Profile Flow (For New Google Accounts)
export const completeGoogleProfile = async (uid, profileData) => {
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
  } catch (error) {
    console.error('Complete profile error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Sign out
export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Signout error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Get user profile from Firestore
export const getUserProfile = async (uid) => {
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
  } catch (error) {
    console.error('Get user profile error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
