import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../components/Header';

const EmailVerificationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleVerify = () => {
    if (!code || !password || !confirmPassword) { Alert.alert('Error', 'Fill all fields'); return; }
    if (password !== confirmPassword) { Alert.alert('Error', 'Passwords do not match'); return; }
    Alert.alert('Success', 'Password has been reset.', [
      { text: 'OK', onPress: () => navigation.navigate('Auth' as never) }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Verify Email" showProfile={true} />

        <Text style={styles.subtitle}>Enter the 6-digit code sent to {route.params?.email || 'your email'}</Text>
        <View style={styles.form}>
          <Text style={styles.label}>Verification Code</Text>
          <TextInput style={styles.input} value={code} onChangeText={setCode} keyboardType="number-pad" placeholder="123456" placeholderTextColor="#999999" />
          <Text style={styles.label}>New Password</Text>
          <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Enter new password" placeholderTextColor="#999999" />
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput style={styles.input} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry placeholder="Confirm password" placeholderTextColor="#999999" />
          <TouchableOpacity style={styles.button} onPress={handleVerify}><Text style={styles.buttonText}>Verify & Reset</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingTop: 60, paddingBottom: 24, paddingHorizontal: 24 },
  subtitle: { fontSize: 14, color: '#666666', marginBottom: 16 },
  form: {},
  label: { fontSize: 14, fontWeight: '500', color: '#000000', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#000000', backgroundColor: '#FFFFFF', marginBottom: 16 },
  button: { backgroundColor: '#000000', borderRadius: 8, paddingVertical: 16, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },
});

export default EmailVerificationScreen;

