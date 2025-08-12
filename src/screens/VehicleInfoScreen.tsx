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
import Header from '../components/Header';

const VehicleInfoScreen = () => {
  const navigation = useNavigation();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [info, setInfo] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLookup = () => {
    if (!vehicleNumber.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setInfo({
        vehicleNumber: vehicleNumber.toUpperCase(),
        make: 'Toyota',
        model: 'Corolla',
        year: '2018',
        color: 'White',
        owner: 'Nimal Perera',
        status: 'Active',
        licenseExpiry: '2026-01-01',
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Vehicle Information" />

        <View style={styles.searchCard}>
          <Text style={styles.label}>Vehicle Number</Text>
          <View style={styles.row}>
            <TextInput
              style={styles.input}
              value={vehicleNumber}
              onChangeText={setVehicleNumber}
              placeholder="e.g., CAR-1234"
              placeholderTextColor="#999999"
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.lookupButton} onPress={handleLookup} disabled={loading}>
              <Text style={styles.lookupButtonText}>{loading ? 'Looking...' : 'Lookup'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {info && (
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Vehicle Details</Text>
            {[
              ['Vehicle Number', info.vehicleNumber],
              ['Make', info.make],
              ['Model', info.model],
              ['Year', info.year],
              ['Color', info.color],
              ['Owner', info.owner],
              ['License Status', info.status],
              ['License Expiry', info.licenseExpiry],
            ].map(([label, value]) => (
              <View key={label as string} style={styles.rowBetween}>
                <Text style={styles.rowLabel}>{label}</Text>
                <Text style={styles.rowValue}>{value as string}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingTop: 60, paddingBottom: 24 },
  searchCard: { backgroundColor: '#FFFFFF', margin: 16, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#D9D9D9' },
  label: { fontSize: 14, fontWeight: '500', color: '#000000', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#000000', backgroundColor: '#FFFFFF' },
  lookupButton: { backgroundColor: '#000000', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  lookupButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  infoCard: { backgroundColor: '#FFFFFF', marginHorizontal: 16, borderRadius: 12, padding: 16, marginTop: 8, borderWidth: 1, borderColor: '#D9D9D9' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#000000', marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  rowLabel: { fontSize: 14, color: '#666666' },
  rowValue: { fontSize: 14, color: '#000000', fontWeight: '500' },
});

export default VehicleInfoScreen;

