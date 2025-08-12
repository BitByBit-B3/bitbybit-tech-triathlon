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

const CertificateCopyScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    certificateType: '',
    applicantName: '',
    applicantNIC: '',
    relationshipToSubject: '',
    subjectName: '',
    subjectNIC: '',
    birthDate: '',
    birthPlace: '',
    fatherName: '',
    motherName: '',
    copies: '1',
    deliveryMethod: 'pickup',
    address: '',
    phoneNumber: '',
    email: '',
  });
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const certificateTypes = [
    { value: 'birth', label: 'Birth Certificate' },
    { value: 'marriage', label: 'Marriage Certificate' },
    { value: 'death', label: 'Death Certificate' },
    { value: 'divorce', label: 'Divorce Certificate' },
  ];

  const relationships = [
    'Self', 'Spouse', 'Child', 'Parent', 'Sibling', 'Guardian', 'Legal Representative'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const getCertificateFee = () => {
    const baseFee = 100;
    const copiesCount = parseInt(formData.copies, 10) || 1;
    const deliveryFee = formData.deliveryMethod === 'courier' ? 500 : 0;
    return (baseFee * copiesCount) + deliveryFee;
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.certificateType || !formData.applicantName || !formData.applicantNIC || 
        !formData.subjectName || !formData.subjectNIC) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // @ts-ignore
    navigation.navigate('CertificateCopySuccess');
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
          <Text style={styles.title}>Certificate Copy</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Stepper */}
        <View style={styles.stepper}>
          {[1,2,3].map(s => (
            <View key={s} style={[styles.stepDot, step >= s && styles.stepDotActive]} />
          ))}
        </View>

        {/* Step 1: Certificate Type */}
        {step === 1 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certificate Type</Text>
          <View style={styles.typeContainer}>
            {certificateTypes.map((type) => (
              <TouchableOpacity
                key={type.value}
                style={[
                  styles.typeOption,
                  formData.certificateType === type.value && styles.typeOptionSelected
                ]}
                onPress={() => handleInputChange('certificateType', type.value)}
              >
                <Text style={[
                  styles.typeOptionText,
                  formData.certificateType === type.value && styles.typeOptionTextSelected
                ]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={() => setStep(2)}>
            <Text style={styles.submitButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
        )}

        {/* Step 2: Applicant & Subject Information */}
        {step === 2 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Applicant Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.applicantName}
              onChangeText={(value) => handleInputChange('applicantName', value)}
              placeholder="Enter your full name"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>NIC Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.applicantNIC}
              onChangeText={(value) => handleInputChange('applicantNIC', value)}
              placeholder="Enter your NIC number"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Relationship to Certificate Subject *</Text>
            <View style={styles.relationshipContainer}>
              {relationships.map((relation, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.relationshipOption,
                    formData.relationshipToSubject === relation && styles.relationshipOptionSelected
                  ]}
                  onPress={() => handleInputChange('relationshipToSubject', relation)}
                >
                  <Text style={[
                    styles.relationshipText,
                    formData.relationshipToSubject === relation && styles.relationshipTextSelected
                  ]}>
                    {relation}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={() => setStep(3)}>
            <Text style={styles.submitButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
        )}

        {/* Step 3: Delivery & Contact */}
        {step === 3 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certificate Subject Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Subject Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.subjectName}
              onChangeText={(value) => handleInputChange('subjectName', value)}
              placeholder="Enter subject's full name"
              placeholderTextColor="#999999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Subject NIC Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.subjectNIC}
              onChangeText={(value) => handleInputChange('subjectNIC', value)}
              placeholder="Enter subject's NIC number"
              placeholderTextColor="#999999"
            />
          </View>

          {formData.certificateType === 'birth' && (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Date of Birth</Text>
                <TextInput
                  style={styles.input}
                  value={formData.birthDate}
                  onChangeText={(value) => handleInputChange('birthDate', value)}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="#999999"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Place of Birth</Text>
                <TextInput
                  style={styles.input}
                  value={formData.birthPlace}
                  onChangeText={(value) => handleInputChange('birthPlace', value)}
                  placeholder="Enter place of birth"
                  placeholderTextColor="#999999"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Father's Name</Text>
                <TextInput
                  style={styles.input}
                  value={formData.fatherName}
                  onChangeText={(value) => handleInputChange('fatherName', value)}
                  placeholder="Enter father's full name"
                  placeholderTextColor="#999999"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Mother's Name</Text>
                <TextInput
                  style={styles.input}
                  value={formData.motherName}
                  onChangeText={(value) => handleInputChange('motherName', value)}
                  placeholder="Enter mother's full name"
                  placeholderTextColor="#999999"
                />
              </View>
            </>
          )}
        </View>
        )}

        {/* Delivery Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Options</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Number of Copies</Text>
            <TextInput
              style={styles.input}
              value={formData.copies}
              onChangeText={(value) => handleInputChange('copies', value)}
              placeholder="1"
              placeholderTextColor="#999999"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.deliveryContainer}>
            <TouchableOpacity
              style={[
                styles.deliveryOption,
                formData.deliveryMethod === 'pickup' && styles.deliveryOptionSelected
              ]}
              onPress={() => handleInputChange('deliveryMethod', 'pickup')}
            >
              <Text style={[
                styles.deliveryText,
                formData.deliveryMethod === 'pickup' && styles.deliveryTextSelected
              ]}>
                Pickup from Office (Free)
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.deliveryOption,
                formData.deliveryMethod === 'courier' && styles.deliveryOptionSelected
              ]}
              onPress={() => handleInputChange('deliveryMethod', 'courier')}
            >
              <Text style={[
                styles.deliveryText,
                formData.deliveryMethod === 'courier' && styles.deliveryTextSelected
              ]}>
                Courier Delivery (+LKR 500)
              </Text>
            </TouchableOpacity>
          </View>

          {formData.deliveryMethod === 'courier' && (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Delivery Address</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                placeholder="Enter complete delivery address"
                placeholderTextColor="#999999"
                multiline
                numberOfLines={3}
              />
            </View>
          )}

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

        {/* Fee Summary */}
        <View style={styles.feeSection}>
          <Text style={styles.feeTitle}>Fee Summary</Text>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Certificate Fee ({formData.copies || 1} copies):</Text>
            <Text style={styles.feeValue}>LKR {((parseInt(formData.copies, 10) || 1) * 100).toLocaleString()}</Text>
          </View>
          {formData.deliveryMethod === 'courier' && (
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Courier Delivery:</Text>
              <Text style={styles.feeValue}>LKR 500</Text>
            </View>
          )}
          <View style={styles.feeTotalRow}>
            <Text style={styles.feeTotalLabel}>Total Amount:</Text>
            <Text style={styles.feeTotalValue}>LKR {getCertificateFee().toLocaleString()}</Text>
          </View>
        </View>

        {/* Submit Button */}
        {step === 3 && (
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit Application</Text>
          </TouchableOpacity>
        )}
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
  typeContainer: {
    gap: 8,
  },
  typeOption: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F8F8',
  },
  typeOptionSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  typeOptionText: {
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
  },
  typeOptionTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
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
  relationshipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  relationshipOption: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F8F8F8',
  },
  relationshipOptionSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  relationshipText: {
    fontSize: 14,
    color: '#000000',
  },
  relationshipTextSelected: {
    color: '#FFFFFF',
  },
  deliveryContainer: {
    gap: 12,
  },
  deliveryOption: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F8F8',
  },
  deliveryOptionSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  deliveryText: {
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
  },
  deliveryTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  feeSection: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  feeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  feeLabel: {
    fontSize: 14,
    color: '#666666',
  },
  feeValue: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  feeTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  feeTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  feeTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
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

export default CertificateCopyScreen;