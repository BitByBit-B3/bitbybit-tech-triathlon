import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '../types/navigation';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';

const VehicleLicenseScreen = () => {
  const navigation = useNavigation<RootStackScreenProps<'VehicleLicense'>['navigation']>();
  const [plateNumber, setPlateNumber] = useState('');
  const [currentStep, setCurrentStep] = useState<'input' | 'documents' | 'fee'>('input');
  const [uploadStatus, setUploadStatus] = useState({
    insurance: false,
    emission: false,
  });

  const handleUploadDocument = (docType: 'insurance' | 'emission') => {
    // Simulate document upload
    setUploadStatus(prev => ({ ...prev, [docType]: true }));
    Alert.alert('Success', `${docType === 'insurance' ? 'Insurance' : 'Emission Certificate'} uploaded successfully!`);
  };

  const handleContinue = () => {
    if (currentStep === 'input') {
      if (!plateNumber) {
        Alert.alert('Error', 'Please enter plate number');
        return;
      }
      setCurrentStep('documents');
    } else if (currentStep === 'documents') {
      if (!uploadStatus.insurance || !uploadStatus.emission) {
        Alert.alert('Error', 'Please upload all required documents');
        return;
      }
      setCurrentStep('fee');
    } else {
      navigation.navigate('VehicleLicenseSuccess');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="VEHICLE LICENSE RENEWAL" showNotification={false} showProfile={true} />

        {currentStep === 'input' && (
          <View style={styles.section}>
            <TextInput
              style={styles.plateInput}
              value={plateNumber}
              onChangeText={setPlateNumber}
              placeholder="Plate Number (ABC-1234)"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
          </View>
        )}

        {currentStep === 'documents' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Required Documents</Text>
            
            <TouchableOpacity 
              style={[styles.uploadButton, uploadStatus.insurance && styles.uploadButtonActive]}
              onPress={() => handleUploadDocument('insurance')}
            >
              <Text style={[styles.uploadButtonText, uploadStatus.insurance && styles.uploadButtonTextActive]}>
                {uploadStatus.insurance ? 'Upload Insurance ✓' : 'Upload Insurance'}
              </Text>
            </TouchableOpacity>

            {uploadStatus.insurance && (
              <View style={styles.uploadSuccess}>
                <View style={styles.checkIcon}>
                  <Feather name="check" size={20} color="#000000" />
                </View>
                <Text style={styles.uploadSuccessText}>Insurance Documents Uploaded Successfully</Text>
              </View>
            )}

            <TouchableOpacity 
              style={[styles.uploadButton, uploadStatus.emission && styles.uploadButtonActive]}
              onPress={() => handleUploadDocument('emission')}
            >
              <Text style={[styles.uploadButtonText, uploadStatus.emission && styles.uploadButtonTextActive]}>
                {uploadStatus.emission ? 'Upload Emission Certificate ✓' : 'Upload Emission Certificate'}
              </Text>
            </TouchableOpacity>

            {uploadStatus.emission && (
              <View style={styles.uploadSuccess}>
                <View style={styles.checkIcon}>
                  <Feather name="check" size={20} color="#000000" />
                </View>
                <Text style={styles.uploadSuccessText}>Emission Certificate Uploaded Successfully</Text>
              </View>
            )}
          </View>
        )}

        {currentStep === 'fee' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fee Calculation</Text>
            
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Base License Fee</Text>
              <Text style={styles.feeValue}>Rs. 2,500</Text>
            </View>
            
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Tax</Text>
              <Text style={styles.feeValue}>Rs. 500</Text>
            </View>
            
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Surcharge</Text>
              <Text style={styles.feeValue}>Rs. 100</Text>
            </View>
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Fee</Text>
              <Text style={styles.totalValue}>Rs. 3100</Text>
            </View>
          </View>
        )}

        {/* Continue Button */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>
            {currentStep === 'fee' ? 'Continue' : currentStep === 'documents' ? 'Calculate Fee & Continue' : 'Continue'}
          </Text>
        </TouchableOpacity>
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
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginBottom: 0,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  plateInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#F8F8F8',
    marginBottom: 16,
  },
  uploadButton: {
    backgroundColor: '#E5E5E5',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadButtonActive: {
    backgroundColor: '#000000',
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
  uploadButtonTextActive: {
    color: '#FFFFFF',
  },
  uploadSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  checkIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  uploadSuccessText: {
    fontSize: 14,
    color: '#000000',
    flex: 1,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  feeLabel: {
    fontSize: 16,
    color: '#666666',
  },
  feeValue: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    color: '#000000',
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 18,
    color: '#000000',
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default VehicleLicenseScreen;