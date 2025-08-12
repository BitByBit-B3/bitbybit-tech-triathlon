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

interface Fine {
  id: string;
  violation: string;
  location: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid';
}

const TrafficFinesScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'vehicle' | 'nic'>('vehicle');
  const [fines, setFines] = useState<Fine[]>([]);
  const [loading, setLoading] = useState(false);

  const mockFines: Fine[] = [
    {
      id: 'TF-2024-001',
      violation: 'Speed Limit Violation',
      location: 'Galle Road, Colombo 03',
      date: '2024-01-15',
      amount: 2500,
      status: 'pending',
    },
    {
      id: 'TF-2024-002',
      violation: 'Improper Parking',
      location: 'Main Street, Kandy',
      date: '2024-01-10',
      amount: 1500,
      status: 'pending',
    },
    {
      id: 'TF-2023-098',
      violation: 'Red Light Violation',
      location: 'Liberty Roundabout, Colombo 03',
      date: '2023-12-20',
      amount: 5000,
      status: 'paid',
    },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Please enter a vehicle number or NIC');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setFines(mockFines);
      setLoading(false);
    }, 1500);
  };

  const handlePayFine = (fine: Fine) => {
    Alert.alert(
      'Pay Fine',
      `Pay LKR ${fine.amount.toLocaleString()} for ${fine.violation}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Pay',
          onPress: () => {
            Alert.alert('Payment Successful', 'Your fine has been paid successfully.');
            setFines(fines.map(f => 
              f.id === fine.id ? { ...f, status: 'paid' as const } : f
            ));
          }
        }
      ]
    );
  };

  const getTotalPending = () => {
    return fines
      .filter(fine => fine.status === 'pending')
      .reduce((total, fine) => total + fine.amount, 0);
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
          <Text style={styles.title}>Traffic Fines</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Check Traffic Fines</Text>
          
          {/* Search Type Toggle */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleOption,
                searchType === 'vehicle' && styles.toggleOptionActive
              ]}
              onPress={() => setSearchType('vehicle')}
            >
              <Text style={[
                styles.toggleText,
                searchType === 'vehicle' && styles.toggleTextActive
              ]}>
                Vehicle Number
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleOption,
                searchType === 'nic' && styles.toggleOptionActive
              ]}
              onPress={() => setSearchType('nic')}
            >
              <Text style={[
                styles.toggleText,
                searchType === 'nic' && styles.toggleTextActive
              ]}>
                NIC Number
              </Text>
            </TouchableOpacity>
          </View>

          {/* Search Input */}
          <View style={styles.searchInputContainer}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={
                searchType === 'vehicle' 
                  ? 'Enter vehicle number (e.g., CAR-1234)'
                  : 'Enter NIC number'
              }
              placeholderTextColor="#999999"
              autoCapitalize={searchType === 'vehicle' ? 'characters' : 'none'}
            />
            <TouchableOpacity 
              style={styles.searchButton} 
              onPress={handleSearch}
              disabled={loading}
            >
              <Text style={styles.searchButtonText}>
                {loading ? 'Searching...' : 'Search'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Results Section */}
        {fines.length > 0 && (
          <View style={styles.resultsSection}>
            {/* Summary */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Fine Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Fines:</Text>
                <Text style={styles.summaryValue}>{fines.length}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Pending:</Text>
                <Text style={styles.summaryValue}>
                  {fines.filter(f => f.status === 'pending').length}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount Due:</Text>
                <Text style={[styles.summaryValue, styles.amountDue]}>
                  LKR {getTotalPending().toLocaleString()}
                </Text>
              </View>
            </View>

            {/* Fines List */}
            <Text style={styles.sectionTitle}>Traffic Violations</Text>
            {fines.map((fine) => (
              <View key={fine.id} style={styles.fineCard}>
                <View style={styles.fineHeader}>
                  <Text style={styles.fineId}>{fine.id}</Text>
                  <View style={[
                    styles.statusBadge,
                    fine.status === 'paid' ? styles.statusPaid : styles.statusPending
                  ]}>
                    <Text style={[
                      styles.statusText,
                      fine.status === 'paid' ? styles.statusTextPaid : styles.statusTextPending
                    ]}>
                      {fine.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
                
                <Text style={styles.fineViolation}>{fine.violation}</Text>
                <Text style={styles.fineLocation}>📍 {fine.location}</Text>
                <Text style={styles.fineDate}>📅 {fine.date}</Text>
                
                <View style={styles.fineFooter}>
                  <Text style={styles.fineAmount}>
                    LKR {fine.amount.toLocaleString()}
                  </Text>
                  {fine.status === 'pending' && (
                    <TouchableOpacity
                      style={styles.payButton}
                      onPress={() => handlePayFine(fine)}
                    >
                      <Text style={styles.payButtonText}>Pay Now</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {/* Pay All Button */}
            {getTotalPending() > 0 && (
              <TouchableOpacity style={styles.payAllButton}>
                <Text style={styles.payAllButtonText}>
                  Pay All Pending (LKR {getTotalPending().toLocaleString()})
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Important Information</Text>
          <Text style={styles.infoText}>
            • Fines must be paid within 30 days to avoid additional charges
          </Text>
          <Text style={styles.infoText}>
            • Late payment penalty: 25% of original fine amount
          </Text>
          <Text style={styles.infoText}>
            • For disputes, visit the nearest traffic police station
          </Text>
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
  searchSection: {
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
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginBottom: 16,
  },
  toggleOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleOptionActive: {
    backgroundColor: '#000000',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  searchInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#F8F8F8',
  },
  searchButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  resultsSection: {
    marginHorizontal: 16,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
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
    fontWeight: '500',
    color: '#000000',
  },
  amountDue: {
    color: '#DC3545',
    fontWeight: 'bold',
  },
  fineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  fineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fineId: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusPending: {
    backgroundColor: '#FFF3CD',
  },
  statusPaid: {
    backgroundColor: '#D4EDDA',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusTextPending: {
    color: '#856404',
  },
  statusTextPaid: {
    color: '#155724',
  },
  fineViolation: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  fineLocation: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  fineDate: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  fineFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fineAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC3545',
  },
  payButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  payButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  payAllButton: {
    backgroundColor: '#DC3545',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  payAllButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  infoSection: {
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
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default TrafficFinesScreen;