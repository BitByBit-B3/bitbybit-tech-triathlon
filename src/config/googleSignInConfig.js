// Google Sign-In Configuration
// You need to get these values from Google Cloud Console

export const googleSignInConfig = {
  // Web Client ID from Google Cloud Console
  // This is the OAuth 2.0 client ID for your web application
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
  
  // iOS Client ID (if you're building for iOS)
  iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
  
  // Android Client ID (if you're building for Android)
  androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  
  // Additional configuration options
  offlineAccess: true,
  hostedDomain: '',
  forceCodeForRefreshToken: true,
  
  // Scopes for what user data you want to access
  scopes: [
    'profile',
    'email'
  ]
};

// Instructions to get these values:
// 1. Go to https://console.cloud.google.com/
// 2. Select your project or create a new one
// 3. Enable Google Sign-In API
// 4. Go to Credentials
// 5. Create OAuth 2.0 Client IDs for:
//    - Web application (for webClientId)
//    - iOS application (for iosClientId)
//    - Android application (for androidClientId)
// 6. Replace the placeholder values above with your actual client IDs
