# File Upload System Setup Guide

## 🚀 **Overview**
This guide will help you set up a complete file upload system for your React Native app using Firebase Storage.

## 📦 **Required Packages**

Install these packages to enable file upload functionality:

```bash
# Document picker for selecting files
npm install react-native-document-picker

# Image picker for photos and camera
npm install react-native-image-picker

# React Native Vector Icons (if not already installed)
npm install react-native-vector-icons

# For Android, you might also need:
npm install @react-native-community/clipboard
```

## 🔧 **Platform-Specific Setup**

### **Android Setup**

1. **Update `android/app/src/main/AndroidManifest.xml`:**
```xml
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.INTERNET" />

<!-- For Android 11+ (API level 30+) -->
<uses-permission android:name="android.permission.MANAGE_EXTERNAL_STORAGE" />
```

2. **Update `android/app/build.gradle`:**
```gradle
android {
    defaultConfig {
        // ... other config
        missingDimensionStrategy 'react-native-camera', 'general'
    }
}
```

### **iOS Setup**

1. **Update `ios/YourApp/Info.plist`:**
```xml
<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs access to your photo library to select images for upload.</string>
<key>NSCameraUsageDescription</key>
<string>This app needs access to your camera to take photos for upload.</string>
<key>NSPhotoLibraryAddUsageDescription</key>
<string>This app needs access to your photo library to save images.</string>
```

2. **Update `ios/Podfile`:**
```ruby
target 'YourApp' do
  # ... other pods
  
  permissions_path = '../node_modules/react-native-permissions/ios'
  pod 'Permission-Camera', :path => "#{permissions_path}/Camera"
  pod 'Permission-PhotoLibrary', :path => "#{permissions_path}/PhotoLibrary"
end
```

## 🔥 **Firebase Storage Setup**

### **1. Enable Firebase Storage**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Storage** in the left sidebar
4. Click **Get Started**
5. Choose a location for your storage bucket
6. Start in test mode (for development)

### **2. Update Security Rules**
In Firebase Console → Storage → Rules, update with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow users to upload files to their own folder
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow public read access to profile images (optional)
    match /users/{userId}/profile/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📱 **How to Use the File Uploader**

### **Basic Usage**
```javascript
import FileUploader from '../components/FileUploader';

<FileUploader
  title="Upload Document"
  subtitle="Select a file to upload"
  allowedTypes={['pdf', 'doc', 'jpg']}
  maxFileSize={5 * 1024 * 1024} // 5MB
  userId="user123"
  documentType="identity_document"
  onFileSelected={(file) => console.log('File selected:', file)}
  onUploadComplete={(result) => console.log('Upload complete:', result)}
  onUploadError={(error) => console.log('Upload error:', error)}
/>
```

### **Advanced Usage**
```javascript
<FileUploader
  title="Profile Photo"
  subtitle="Take a photo or choose from gallery"
  allowedTypes={['jpg', 'jpeg', 'png']}
  maxFileSize={2 * 1024 * 1024} // 2MB
  userId={currentUser.uid}
  documentType="profile_photo"
  showPreview={true}
  onUploadComplete={(result) => {
    // Save the download URL to user profile
    updateUserProfile({ profileImageUrl: result.downloadURL });
  }}
/>
```

## 🎯 **Features Available**

### **File Selection Options**
- 📁 **Document Picker** - Select any file type
- 📷 **Gallery Picker** - Choose from photo library
- 📸 **Camera** - Take a new photo

### **File Validation**
- ✅ **File Type Check** - Only allowed file types
- ✅ **File Size Check** - Configurable maximum size
- ✅ **File Preview** - See selected files before upload

### **Upload Features**
- 📤 **Progress Tracking** - Real-time upload progress
- 🔄 **Error Handling** - Comprehensive error management
- 💾 **Firebase Storage** - Secure cloud storage
- 📍 **Organized Structure** - Files organized by user and type

## 🗂️ **File Organization Structure**

Files are automatically organized in Firebase Storage:

```
users/
├── {userId}/
│   ├── documents/
│   │   ├── nicFront_timestamp_filename.pdf
│   │   ├── nicBack_timestamp_filename.pdf
│   │   └── proofOfAddress_timestamp_filename.jpg
│   ├── profile/
│   │   └── profile_timestamp.jpg
│   └── services/
│       ├── vehicle_license/
│       │   └── license_timestamp_filename.pdf
│       └── traffic_fines/
│           └── payment_proof_timestamp_filename.jpg
```

## 🧪 **Testing the Upload System**

### **1. Test File Selection**
- Try selecting different file types
- Test with files larger than max size
- Verify file type restrictions work

### **2. Test Upload Process**
- Check progress bar updates
- Verify files appear in Firebase Storage
- Test error handling with network issues

### **3. Test File Management**
- Verify files are organized correctly
- Check download URLs work
- Test file removal functionality

## 🔒 **Security Considerations**

- **User Isolation** - Users can only access their own files
- **File Type Validation** - Server-side validation of file types
- **Size Limits** - Prevent abuse with file size restrictions
- **Secure URLs** - Firebase Storage provides secure download URLs

## 🆘 **Troubleshooting**

### **Common Issues**

#### "Permission denied"
- Check Android/iOS permissions in manifest/plist
- Verify camera and storage permissions are granted

#### "File too large"
- Check `maxFileSize` configuration
- Verify Firebase Storage rules allow the file size

#### "Upload failed"
- Check internet connection
- Verify Firebase Storage is enabled
- Check Firebase Storage security rules

#### "File type not allowed"
- Verify `allowedTypes` array includes the file extension
- Check file extension is properly detected

## 📚 **Additional Resources**

- [React Native Document Picker](https://github.com/rnmods/react-native-document-picker)
- [React Native Image Picker](https://github.com/react-native-image-picker/react-native-image-picker)
- [Firebase Storage Documentation](https://firebase.google.com/docs/storage)
- [React Native Permissions](https://github.com/zoontek/react-native-permissions)

## 🎉 **You're All Set!**

Your app now has a fully functional file upload system that can:
- Select files from device storage
- Take photos with camera
- Choose images from gallery
- Upload to Firebase Storage
- Track upload progress
- Handle errors gracefully
- Organize files by user and type

Use the `FileUploader` component anywhere in your app where you need file upload functionality!
