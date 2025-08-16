import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Alert 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';

const UpdateProfileScreen = () => {
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState({
    fullName: 'Amara Silva',
    email: 'amara.silva@email.com',
    contactNumber: '+94 77 123 4567',
  });

  const handleSave = () => {
    // Validate inputs
    if (!profileData.fullName.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }
    if (!profileData.email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    if (!profileData.contactNumber.trim()) {
      Alert.alert('Error', 'Please enter your contact number');
      return;
    }

    // Show success message and navigate back
    Alert.alert('Success', 'Profile updated successfully!', [
      {
        text: 'OK',
        onPress: () => navigation.goBack()
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="UPDATE PROFILE" showNotification={false} />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Profile Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Feather name="user" size={32} color="#666666" />
          </View>
          <Text style={styles.userName}>Amara Silva</Text>
          <TouchableOpacity style={styles.editPhotoButton}>
            <Text style={styles.editPhotoText}>Edit Profile Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Edit Form */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={profileData.fullName}
            onChangeText={(text) => setProfileData({...profileData, fullName: text})}
            placeholder="Full Name"
            placeholderTextColor="#999999"
          />

          <Text style={styles.sectionTitle}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={profileData.email}
            onChangeText={(text) => setProfileData({...profileData, email: text})}
            placeholder="Email Address"
            placeholderTextColor="#999999"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.sectionTitle}>Contact Number</Text>
          <TextInput
            style={styles.input}
            value={profileData.contactNumber}
            onChangeText={(text) => setProfileData({...profileData, contactNumber: text})}
            placeholder="Contact Number"
            placeholderTextColor="#999999"
            keyboardType="phone-pad"
          />
        </View>

        {/* Save Button */}
        <View style={styles.buttonSection}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    paddingBottom: 24,
  },
  avatarSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  editPhotoButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  editPhotoText: {
    fontSize: 14,
    color: '#666666',
    textDecorationLine: 'underline',
  },
  formSection: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#F8F8F8',
  },
  buttonSection: {
    paddingHorizontal: 16,
  },
  saveButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default UpdateProfileScreen;