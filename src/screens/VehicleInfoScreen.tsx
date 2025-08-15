import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../components/Header';

interface VehicleInfo {
  make: string;
  model: string;
  year: string;
  bodyType: string;
  color: string;
  registrationDate: string;
  currentStatus: string;
  expiryDate: string;
  currentOwner: string;
  ownershipDate: string;
  engineNumber: string;
  chassisNumber: string;
  fuelType: string;
}

const VehicleInfoScreen = () => {
  const navigation = useNavigation();
  const [plateNumber, setPlateNumber] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState<VehicleInfo | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLookup = () => {
    if (!plateNumber.trim()) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVehicleInfo({
        make: 'Toyota',
        model: 'Prius',
        year: '2018',
        bodyType: 'Hatchback',
        color: 'Silver',
        registrationDate: '2018-05-15',
        currentStatus: 'Active',
        expiryDate: '2024-05-14',
        currentOwner: 'S* P*',
        ownershipDate: '2020-08-20',
        engineNumber: '123****789',
        chassisNumber: 'ABC****XYZ',
        fuelType: 'Petrol',
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="VEHICLE INFORMATION" showNotification={false} showProfile={true} />

        {/* Search Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enter Vehicle Plate Number</Text>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={plateNumber}
              onChangeText={setPlateNumber}
              placeholder="(e.g., ABC-1234)"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
            <TouchableOpacity 
              style={styles.lookupButton} 
              onPress={handleLookup}
              disabled={loading}
            >
              <Text style={styles.lookupButtonText}>
                {loading ? 'Looking up...' : 'Lookup'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Vehicle Information Display */}
        {vehicleInfo && (
          <View style={styles.section}>
            {/* Basic Information */}
            <Text style={styles.sectionTitle}>Basic Information</Text>
            
            <View style={styles.infoGrid}>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Make</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.make}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Model</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.model}</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Year of Manufacture</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.year}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Body Type</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.bodyType}</Text>
                </View>
              </View>

              <View style={styles.singleInfoItem}>
                <Text style={styles.infoLabel}>Color</Text>
                <Text style={styles.infoValue}>{vehicleInfo.color}</Text>
              </View>
            </View>

            {/* Registration Details */}
            <Text style={styles.sectionTitle}>Registration Details</Text>
            
            <View style={styles.infoGrid}>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Registration Date</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.registrationDate}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Current Status</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.currentStatus}</Text>
                </View>
              </View>

              <View style={styles.singleInfoItem}>
                <Text style={styles.infoLabel}>Expiry Date</Text>
                <Text style={styles.infoValue}>{vehicleInfo.expiryDate}</Text>
              </View>
            </View>

            {/* Ownership Details */}
            <Text style={styles.sectionTitle}>Ownership Details</Text>
            
            <View style={styles.infoGrid}>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Current Owner</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.currentOwner}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Ownership Date</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.ownershipDate}</Text>
                </View>
              </View>
            </View>

            {/* Additional Information */}
            <Text style={styles.sectionTitle}>Additional Information</Text>
            
            <View style={styles.infoGrid}>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Engine Number</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.engineNumber}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Chassis Number</Text>
                  <Text style={styles.infoValue}>{vehicleInfo.chassisNumber}</Text>
                </View>
              </View>

              <View style={styles.singleInfoItem}>
                <Text style={styles.infoLabel}>Fuel Type</Text>
                <Text style={styles.infoValue}>{vehicleInfo.fuelType}</Text>
              </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity style={styles.historyButton}>
              <Text style={styles.historyButtonText}>View Previous Ownership History</Text>
            </TouchableOpacity>
          </View>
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
    marginBottom: 16,
  },
  inputContainer: {
    gap: 12,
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
  lookupButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingHorizontal: 32,
  },
  lookupButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  infoGrid: {
    marginBottom: 32,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  infoItem: {
    flex: 1,
    marginRight: 16,
  },
  singleInfoItem: {
    marginBottom: 24,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
  },
  historyButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginTop: 8,
  },
  historyButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
});

export default VehicleInfoScreen;