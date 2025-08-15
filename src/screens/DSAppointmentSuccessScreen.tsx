import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';

const DSAppointmentSuccessScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="DS APPOINTMENT" showNotification={false} showProfile={true} />

      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successSection}>
          <View style={styles.successIcon}>
            <Feather name="check" size={32} color="#000000" />
          </View>
          
          <Text style={styles.successTitle}>Your Appointment Has Been Booked!</Text>
          <Text style={styles.successSubtitle}>You will receive an email confirmation shortly.</Text>
        </View>

        {/* Appointment Details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Confirmation Number</Text>
            <Text style={styles.detailValue}>1234567890</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Office Location</Text>
            <Text style={styles.detailValue}>Divisional Secretariat, Colombo</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date</Text>
            <Text style={styles.detailValue}>2024-09-19</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Purpose of Appointment</Text>
            <Text style={styles.detailValue}>National Identity Card</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity style={styles.calendarButton}>
          <Text style={styles.calendarButtonText}>Add to Calendar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.rescheduleButton}>
          <Text style={styles.rescheduleButtonText}>Reschedule/Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F5F5',
  },
  content: { 
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 20,
  },
  successSection: { 
    alignItems: 'center', 
    marginBottom: 40,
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
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#000000', 
    marginBottom: 8,
    textAlign: 'center',
  },
  successSubtitle: { 
    fontSize: 14, 
    color: '#666666', 
    textAlign: 'center',
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailRow: {
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
  calendarButton: { 
    backgroundColor: '#000000', 
    borderRadius: 8, 
    paddingVertical: 16, 
    alignItems: 'center',
    marginBottom: 12,
  },
  calendarButtonText: { 
    color: '#FFFFFF', 
    fontWeight: 'bold', 
    fontSize: 16,
  },
  rescheduleButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  rescheduleButtonText: {
    color: '#666666',
    fontWeight: '500',
    fontSize: 16,
  },
});

export default DSAppointmentSuccessScreen;