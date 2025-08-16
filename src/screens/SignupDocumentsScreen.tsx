import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import authService from '../services/authService';
import { commonStyles, navigationStyles, colors } from '../styles';

const SignupDocumentsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [uploadedDocuments, setUploadedDocuments] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requiredDocuments = [
    {
      key: 'nicFront',
      title: 'NIC Front Side',
      subtitle: 'Upload the front side of your National Identity Card',
      allowedTypes: ['jpg', 'jpeg', 'png', 'pdf'],
      maxFileSize: 5 * 1024 * 1024, // 5MB
    },
    {
      key: 'nicBack',
      title: 'NIC Back Side',
      subtitle: 'Upload the back side of your National Identity Card',
      allowedTypes: ['jpg', 'jpeg', 'png', 'pdf'],
      maxFileSize: 5 * 1024 * 1024, // 5MB
    },
    {
      key: 'proofOfAddress',
      title: 'Proof of Address',
      subtitle: 'Upload utility bill, bank statement, or rental agreement',
      allowedTypes: ['jpg', 'jpeg', 'png', 'pdf'],
      maxFileSize: 5 * 1024 * 1024, // 5MB
    },
    {
      key: 'passportPhoto',
      title: 'Passport Size Photo',
      subtitle: 'Upload a recent passport size photograph',
      allowedTypes: ['jpg', 'jpeg', 'png'],
      maxFileSize: 2 * 1024 * 1024, // 2MB
    }
  ];

  const canProceed = () => {
    // For UI purposes, always allow proceeding
    return true;
  };

  const handleSubmit = async () => {
    if (!canProceed()) {
      Alert.alert(
        'Documents Required',
        'Please upload all required documents before proceeding.'
      );
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Here you would typically save the document references to Firestore
      // For now, we'll just show success and navigate
      
      Alert.alert(
        'Success!',
        'All documents have been uploaded successfully.',
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('Main' as never)
          }
        ]
      );
    } catch (error) {
      console.error('Submit error:', error);
      Alert.alert('Error', 'Failed to submit documents. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCurrentUserId = () => {
    const user = authService.getCurrentUser();
    return user?.uid || 'temp_user';
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <View style={navigationStyles.header}>
          <TouchableOpacity
            style={navigationStyles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={navigationStyles.title}>Upload Documents</Text>
        </View>

        <View style={commonStyles.content}>
          <Text style={navigationStyles.description}>
            Please upload the following documents to complete your registration. 
            All documents will be securely stored and used only for verification purposes.
          </Text>

          {requiredDocuments.map((document) => (
            <View key={document.key} style={styles.documentCard}>
              <Text style={styles.documentTitle}>{document.title}</Text>
              <Text style={styles.documentSubtitle}>{document.subtitle}</Text>
              <TouchableOpacity style={styles.uploadButton}>
                <Icon name="upload" size={20} color={colors.accent} />
                <Text style={styles.uploadButtonText}>Upload Document</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={navigationStyles.submitSection}>
            <TouchableOpacity
              style={[
                navigationStyles.submitButton,
                (!canProceed() || isSubmitting) && navigationStyles.submitButtonDisabled
              ]}
              onPress={handleSubmit}
              disabled={!canProceed() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Icon name="loader" size={20} color={colors.white} />
                  <Text style={navigationStyles.submitButtonText}>Processing...</Text>
                </>
              ) : (
                <>
                  <Icon name="check-circle" size={20} color={colors.white} />
                  <Text style={navigationStyles.submitButtonText}>Submit Documents</Text>
                </>
              )}
            </TouchableOpacity>

            {!canProceed() && (
              <Text style={navigationStyles.helpText}>
                Please upload all required documents to continue
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  documentCard: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  documentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  documentSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundLight,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: 'dashed',
  },
  uploadButtonText: {
    marginLeft: 8,
    fontSize: 14,
    color: colors.accent,
    fontWeight: '500',
  },
});

export default SignupDocumentsScreen;

