import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

const PasswordResetScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  const handleSendCode = () => {
    if (!email) { Alert.alert('Error', 'Enter your email'); return; }
    Alert.alert('Verification Sent', 'We sent a 6-digit code to your email.', [
      { text: 'OK', onPress: () => navigation.navigate('EmailVerification' as never, { email } as never) }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Reset Password" showProfile={true} />

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#999999"
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TouchableOpacity style={styles.button} onPress={handleSendCode}>
            <Text style={styles.buttonText}>Send Verification Code</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingBottom: 24, paddingHorizontal: 24 },
  form: {},
  label: { fontSize: 14, fontWeight: '500', color: '#000000', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#000000', backgroundColor: '#FFFFFF', marginBottom: 16 },
  button: { backgroundColor: '#000000', borderRadius: 8, paddingVertical: 16, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
});

export default PasswordResetScreen;

