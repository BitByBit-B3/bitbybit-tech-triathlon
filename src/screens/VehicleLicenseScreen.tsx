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

const VehicleLicenseScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    chassisNumber: '',
    engineNumber: '',
    ownerNIC: '',
    ownerName: '',
    address: '',
    phoneNumber: '',
    email: '',
  });

  const [documents, setDocuments] = useState({
    currentLicense: false,
    insurance: false,
    emission: false,
    inspection: false,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleDocumentToggle = (document: keyof typeof documents) => {
    setDocuments({ ...documents, [document]: !documents[document] });
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.vehicleNumber || !formData.chassisNumber || !formData.ownerNIC || !formData.ownerName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const missingDocs = Object.entries(documents).filter(([_, uploaded]) => !uploaded);
    if (missingDocs.length > 0) {
      Alert.alert('Error', 'Please upload all required documents');
      return;
    }

    // @ts-ignore
    navigation.navigate('VehicleLicenseSuccess');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Vehicle License Renewal</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Vehicle Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Vehicle Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.vehicleNumber}
              onChangeText={(value) => handleInputChange('vehicleNumber', value)}
              placeholder="e.g., CAR-1234"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Chassis Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.chassisNumber}
              onChangeText={(value) => handleInputChange('chassisNumber', value)}
              placeholder="Enter chassis number"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Engine Number</Text>
            <TextInput
              style={styles.input}
              value={formData.engineNumber}
              onChangeText={(value) => handleInputChange('engineNumber', value)}
              placeholder="Enter engine number"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
          </View>
        </View>

        {/* Owner Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Owner Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Owner NIC *</Text>
            <TextInput
              style={styles.input}
              value={formData.ownerNIC}
              onChangeText={(value) => handleInputChange('ownerNIC', value)}
              placeholder="Enter NIC number"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Owner Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.ownerName}
              onChangeText={(value) => handleInputChange('ownerName', value)}
              placeholder="Enter full name"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.address}
              onChangeText={(value) => handleInputChange('address', value)}
              placeholder="Enter complete address"
              placeholderTextColor="#999999"
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={formData.phoneNumber}
              onChangeText={(value) => handleInputChange('phoneNumber', value)}
              placeholder="Enter phone number"
              placeholderTextColor="#999999"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              placeholder="Enter email address"
              placeholderTextColor="#999999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Required Documents */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Required Documents</Text>
          
          <View style={styles.documentContainer}>
            <TouchableOpacity
              style={styles.documentItem}
              onPress={() => handleDocumentToggle('currentLicense')}
            >
              <View style={[
                styles.checkbox,
                documents.currentLicense && styles.checkboxSelected
              ]}>
                {documents.currentLicense && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.documentText}>Current License Copy</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.documentItem}
              onPress={() => handleDocumentToggle('insurance')}
            >
              <View style={[
                styles.checkbox,
                documents.insurance && styles.checkboxSelected
              ]}>
                {documents.insurance && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.documentText}>Insurance Certificate</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.documentItem}
              onPress={() => handleDocumentToggle('emission')}
            >
              <View style={[
                styles.checkbox,
                documents.emission && styles.checkboxSelected
              ]}>
                {documents.emission && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.documentText}>Emission Test Certificate</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.documentItem}
              onPress={() => handleDocumentToggle('inspection')}
            >
              <View style={[
                styles.checkbox,
                documents.inspection && styles.checkboxSelected
              ]}>
                {documents.inspection && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.documentText}>Vehicle Inspection Report</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fee Information */}
        <View style={styles.feeSection}>
          <Text style={styles.feeTitle}>Processing Fee</Text>
          <Text style={styles.feeAmount}>LKR 2,500.00</Text>
          <Text style={styles.feeNote}>Payment will be collected upon document verification</Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Application</Text>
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
    paddingTop: 60,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#000000',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  placeholder: {
    width: 32,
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
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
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
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  documentContainer: {
    gap: 12,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  documentText: {
    fontSize: 16,
    color: '#000000',
  },
  feeSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  feeTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
    marginBottom: 8,
  },
  feeAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  feeNote: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default VehicleLicenseScreen;