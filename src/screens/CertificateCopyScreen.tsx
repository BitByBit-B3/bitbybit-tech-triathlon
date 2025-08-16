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

const CertificateCopyScreen = () => {
  const navigation = useNavigation<RootStackScreenProps<'CertificateCopy'>['navigation']>();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [numberOfCopies, setNumberOfCopies] = useState('');
  const [currentStep, setCurrentStep] = useState<'category' | 'copies' | 'review' | 'payment'>('category');

  const categories = [
    'Select a category', 'Birth Certificate', 'Marriage Certificate', 'Death Certificate', 'NIC'
  ];

  const handleContinue = () => {
    if (currentStep === 'category') {
      if (!selectedCategory || selectedCategory === 'Select a category') {
        Alert.alert('Error', 'Please select a category');
        return;
      }
      setCurrentStep('copies');
    } else if (currentStep === 'copies') {
      if (!numberOfCopies) {
        Alert.alert('Error', 'Please enter number of copies');
        return;
      }
      setCurrentStep('review');
    } else if (currentStep === 'review') {
      setCurrentStep('payment');
    } else {
      navigation.navigate('CertificateCopySuccess');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="CERTIFICATE COPY" showNotification={false} showProfile={true} />

        <View style={styles.section}>
          {currentStep === 'category' && (
            <>
              <Text style={styles.sectionTitle}>Certificates</Text>
              <Text style={styles.subTitle}>Select Category</Text>
              <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>
                  {selectedCategory || 'Select a category'}
                </Text>
                <Feather name="chevron-down" size={20} color="#000000" />
              </TouchableOpacity>
            </>
          )}

          {currentStep === 'copies' && (
            <>
              <Text style={styles.sectionTitle}>Certificates</Text>
              <Text style={styles.subTitle}>Select Category</Text>
              <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>{selectedCategory}</Text>
                <Feather name="chevron-down" size={20} color="#000000" />
              </TouchableOpacity>
              
              <Text style={styles.subTitle}>Number of Copies</Text>
              <TextInput
                style={styles.input}
                value={numberOfCopies}
                onChangeText={setNumberOfCopies}
                placeholder="Enter"
                placeholderTextColor="#999999"
                keyboardType="numeric"
              />
            </>
          )}

          {currentStep === 'review' && (
            <>
              <Text style={styles.sectionTitle}>Review Order & Pay</Text>
              
              <Text style={styles.orderSummaryTitle}>Order Summary</Text>
              <View style={styles.orderSummaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Document Type</Text>
                  <Text style={styles.summaryValue}>{selectedCategory}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Number of Copies</Text>
                  <Text style={styles.summaryValue}>{numberOfCopies}</Text>
                </View>
              </View>

              <Text style={styles.paymentDetailsTitle}>Payment Details</Text>
              <View style={styles.totalFeeContainer}>
                <Text style={styles.totalFeeLabel}>Total Fee</Text>
                <Text style={styles.totalFeeValue}>Rs. 1,200</Text>
              </View>
            </>
          )}

          {currentStep === 'payment' && (
            <View style={styles.successContainer}>
              <View style={styles.successIcon}>
                <Feather name="check" size={32} color="#000000" />
              </View>
              <Text style={styles.successTitle}>Your Order Has Been Placed Successfully!</Text>
              <Text style={styles.successSubtitle}>You will receive an email confirmation shortly.</Text>

              <Text style={styles.orderDetailsTitle}>Order Details</Text>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Order Number</Text>
                <Text style={styles.detailValue}>#20240725-12345</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Document Type</Text>
                <Text style={styles.detailValue}>{selectedCategory}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Number of Copies</Text>
                <Text style={styles.detailValue}>{numberOfCopies}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Estimated Delivery/Collection Timeframe</Text>
                <Text style={styles.detailValue}>5-7 business days</Text>
              </View>

              <TouchableOpacity style={styles.orderStatusButton}>
                <Text style={styles.orderStatusButtonText}>View Order Status</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.supportButton}>
                <Text style={styles.supportButtonText}>Contact Support</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Continue Button */}
        {currentStep !== 'payment' && (
          <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueButtonText}>
              {currentStep === 'review' ? 'Pay now' : 'Next'}
            </Text>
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
    paddingBottom: 24,
  },
  section: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 12,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F8F8F8',
    marginBottom: 20,
  },
  dropdownText: {
    fontSize: 16,
    color: '#000000',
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
    marginBottom: 20,
  },
  orderSummaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  orderSummaryCard: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  paymentDetailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  totalFeeContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  totalFeeLabel: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
  },
  totalFeeValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  successContainer: {
    alignItems: 'center',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 32,
  },
  orderDetailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  orderStatusButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginTop: 24,
    marginBottom: 12,
    width: '100%',
  },
  orderStatusButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  supportButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    width: '100%',
  },
  supportButtonText: {
    color: '#666666',
    fontWeight: '500',
    fontSize: 16,
    textAlign: 'center',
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

export default CertificateCopyScreen;