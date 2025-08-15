# Google Sign-In Setup Guide

## 🚀 **Overview**
This guide will help you set up Google Sign-In for your React Native app with Firebase authentication.

## 📋 **Prerequisites**
- Google Cloud Console account
- Firebase project set up
- React Native app with `@react-native-google-signin/google-signin` installed

## 🔧 **Step 1: Google Cloud Console Setup**

### 1.1 Create/Select Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your existing project or create a new one
3. Make sure it's the same project as your Firebase project

### 1.2 Enable APIs
1. Go to **APIs & Services** → **Library**
2. Search for and enable these APIs:
   - **Google Sign-In API**
   - **Google+ API** (if available)

### 1.3 Create OAuth 2.0 Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth 2.0 Client IDs**

#### For Web Application:
1. Choose **Web application**
2. Name: `Your App Name - Web`
3. Authorized JavaScript origins: Add your domains
4. Copy the **Client ID** (ends with `.apps.googleusercontent.com`)

#### For Android Application:
1. Choose **Android**
2. Package name: Your app's package name (e.g., `com.govtech`)
3. SHA-1 certificate fingerprint: Get this from your keystore
4. Copy the **Client ID**

#### For iOS Application:
1. Choose **iOS**
2. Bundle ID: Your app's bundle identifier
3. Copy the **Client ID**

## 🔧 **Step 2: Update Configuration**

### 2.1 Update `src/config/googleSignInConfig.js`
Replace the placeholder values with your actual client IDs:

```javascript
export const googleSignInConfig = {
  webClientId: '123456789-abcdef.apps.googleusercontent.com', // Your web client ID
  iosClientId: '123456789-ghijkl.apps.googleusercontent.com', // Your iOS client ID
  androidClientId: '123456789-mnopqr.apps.googleusercontent.com', // Your Android client ID
  offlineAccess: true,
  hostedDomain: '',
  forceCodeForRefreshToken: true,
  scopes: ['profile', 'email']
};
```

### 2.2 Get SHA-1 Certificate Fingerprint (Android)
```bash
# For debug keystore (development)
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android

# For release keystore (production)
keytool -list -v -keystore your-release-key.keystore -alias your-key-alias
```

## 🔧 **Step 3: Platform-Specific Setup**

### 3.1 Android Setup
1. **Update `android/app/build.gradle`:**
```gradle
defaultConfig {
    // ... other config
    resValue "string", "server_client_id", "YOUR_WEB_CLIENT_ID"
}
```

2. **Update `android/app/src/main/AndroidManifest.xml`:**
```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### 3.2 iOS Setup
1. **Update `ios/YourApp/Info.plist`:**
```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLName</key>
        <string>google</string>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>YOUR_REVERSED_CLIENT_ID</string>
        </array>
    </dict>
</array>
```

2. **Get Reversed Client ID:**
   - Download `GoogleService-Info.plist` from Firebase Console
   - Look for `REVERSED_CLIENT_ID` value

## 🔧 **Step 4: Firebase Configuration**

### 4.1 Update Firebase Security Rules
Make sure your Firestore rules allow user creation:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🧪 **Step 5: Testing**

### 5.1 Test the Flow
1. Run your app
2. Try signing in with Google
3. Check the console for any errors
4. Verify user creation in Firebase Console

### 5.2 Common Issues & Solutions

#### "Google Sign-In not configured"
- Update `googleSignInConfig.js` with your client IDs

#### "SHA-1 certificate fingerprint mismatch"
- Verify SHA-1 in Google Cloud Console matches your keystore

#### "Web client ID not found"
- Make sure you're using the correct web client ID
- Verify the API is enabled

#### "Play Services not available"
- Test on a device with Google Play Services
- Use an emulator with Google Play Services

## 🎯 **Expected Flow**

1. **User clicks "Sign in with Google"**
2. **Google Sign-In popup appears**
3. **User selects Google account**
4. **App receives ID token**
5. **Firebase authenticates user**
6. **User profile is checked in Firestore**
7. **If profile exists → HomeScreen**
8. **If no profile → CompleteProfileScreen**

## 🔒 **Security Notes**

- Never commit your client IDs to public repositories
- Use environment variables for production
- Regularly rotate your OAuth credentials
- Monitor your Google Cloud Console for unusual activity

## 📚 **Additional Resources**

- [Google Sign-In Documentation](https://developers.google.com/identity/sign-in/android)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [React Native Google Sign-In](https://github.com/react-native-google-signin/google-signin)

## 🆘 **Need Help?**

If you encounter issues:
1. Check the console logs for error messages
2. Verify all client IDs are correct
3. Ensure APIs are enabled
4. Check platform-specific setup
5. Verify Firebase configuration
