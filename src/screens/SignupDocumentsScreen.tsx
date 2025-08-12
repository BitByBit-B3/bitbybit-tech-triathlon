import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

const SignupDocumentsScreen = () => {
  const navigation = useNavigation();
  const [docs, setDocs] = useState({ nicFront: false, nicBack: false, proofAddress: false });
  const uploadFields: Array<{ label: string; key: keyof typeof docs }> = [
    { label: 'NIC Front', key: 'nicFront' },
    { label: 'NIC Back', key: 'nicBack' },
    { label: 'Proof of Address', key: 'proofAddress' },
  ];

  const toggle = (key: keyof typeof docs) => setDocs(prev => ({ ...prev, [key]: !prev[key] }));
  const handleSubmit = () => {
    const missing = Object.values(docs).some(v => !v);
    if (missing) { Alert.alert('Upload Required', 'Please upload all documents'); return; }
    Alert.alert('Signup Complete', 'Your account is created.', [{ text: 'OK', onPress: () => navigation.navigate('Main' as never) }]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Upload Documents" />

        <View style={styles.card}>
          {uploadFields.map(({ label, key }) => (
            <TouchableOpacity key={key} style={styles.row} onPress={() => toggle(key)}>
              <View style={[styles.checkbox, docs[key] && styles.checkboxActive]}>
                {docs[key] && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.rowText}>{label}</Text>
              <Text style={styles.rowAction}>{docs[key] ? 'Uploaded' : 'Upload'}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryText}>Finish Signup</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingTop: 60, paddingBottom: 24 },
  card: { backgroundColor: '#FFFFFF', margin: 16, borderRadius: 12, padding: 8, borderWidth: 1, borderColor: '#D9D9D9' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#D9D9D9' },
  checkbox: { width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: '#D9D9D9', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  checkboxActive: { backgroundColor: '#000000', borderColor: '#000000' },
  checkmark: { color: '#FFFFFF', fontWeight: 'bold' },
  rowText: { flex: 1, fontSize: 14, color: '#000000' },
  rowAction: { fontSize: 12, color: '#28A745', fontWeight: '500' },
  primaryButton: { backgroundColor: '#000000', borderRadius: 8, paddingVertical: 16, alignItems: 'center', marginHorizontal: 16 },
  primaryText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});

export default SignupDocumentsScreen;

