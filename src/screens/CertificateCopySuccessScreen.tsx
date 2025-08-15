import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

const CertificateCopySuccessScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Certificate Copy" showProfile={true} />

        <View style={styles.successSection}>
          <View style={styles.successIcon}><Text style={styles.checkmark}>✓</Text></View>
          <Text style={styles.successTitle}>Application Submitted</Text>
          <Text style={styles.successSubtitle}>We will notify you via SMS when it is ready.</Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Home' as never)}>
          <Text style={styles.primaryText}>Go to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingTop: 60, paddingBottom: 24, paddingHorizontal: 16 },
  successSection: { alignItems: 'center', marginTop: 40, marginBottom: 40 },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFFFFF', borderWidth: 3, borderColor: '#000000', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  checkmark: { fontSize: 32, color: '#000000', fontWeight: 'bold' },
  successTitle: { fontSize: 22, fontWeight: 'bold', color: '#000000', marginBottom: 8 },
  successSubtitle: { fontSize: 14, color: '#666666', textAlign: 'center' },
  primaryButton: { backgroundColor: '#000000', borderRadius: 8, paddingVertical: 16, alignItems: 'center' },
  primaryText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});

export default CertificateCopySuccessScreen;

