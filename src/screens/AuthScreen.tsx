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

const AuthScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  
  // Sign In form data
  const [signinData, setSigninData] = useState({
    nic: '',
    password: '',
  });
  
  // Sign Up form data
  const [signupData, setSignupData] = useState({
    fullName: '',
    nic: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleSigninInputChange = (field: string, value: string) => {
    setSigninData({ ...signinData, [field]: value });
  };

  const handleSignupInputChange = (field: string, value: string) => {
    setSignupData({ ...signupData, [field]: value });
  };

  const handleSignIn = () => {
    if (!signinData.nic || !signinData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    navigation.navigate('Main' as never);
  };

  const handleSignUp = () => {
    if (!signupData.fullName || !signupData.nic || !signupData.email || 
        !signupData.phone || !signupData.password || !signupData.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (signupData.password !== signupData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    // @ts-ignore
    navigation.navigate('SignupDocuments');
  };

  const renderSignIn = () => (
    <View style={styles.formContainer}>
      <View style={styles.welcomeSection}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to access government services</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>NIC Number</Text>
        <TextInput
          style={styles.input}
          value={signinData.nic}
          onChangeText={(value) => handleSigninInputChange('nic', value)}
          placeholder="Enter your NIC number"
          placeholderTextColor="#666666"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={signinData.password}
          onChangeText={(value) => handleSigninInputChange('password', value)}
          placeholder="Enter your password"
          placeholderTextColor="#666666"
          secureTextEntry
        />
      </View>

      <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate('PasswordReset' as never)}>
        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.primaryButton} onPress={handleSignIn}>
        <Text style={styles.primaryButtonText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );

  const renderSignUp = () => (
    <View style={styles.formContainer}>
      <View style={styles.welcomeSection}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join us to access government services</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={signupData.fullName}
          onChangeText={(value) => handleSignupInputChange('fullName', value)}
          placeholder="Enter your full name"
          placeholderTextColor="#666666"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>NIC Number</Text>
        <TextInput
          style={styles.input}
          value={signupData.nic}
          onChangeText={(value) => handleSignupInputChange('nic', value)}
          placeholder="Enter your NIC number"
          placeholderTextColor="#666666"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          value={signupData.email}
          onChangeText={(value) => handleSignupInputChange('email', value)}
          placeholder="Enter your email address"
          placeholderTextColor="#666666"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={signupData.phone}
          onChangeText={(value) => handleSignupInputChange('phone', value)}
          placeholder="Enter your phone number"
          placeholderTextColor="#666666"
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={signupData.password}
          onChangeText={(value) => handleSignupInputChange('password', value)}
          placeholder="Enter your password"
          placeholderTextColor="#666666"
          secureTextEntry
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          value={signupData.confirmPassword}
          onChangeText={(value) => handleSignupInputChange('confirmPassword', value)}
          placeholder="Confirm your password"
          placeholderTextColor="#666666"
          secureTextEntry
        />
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={handleSignUp}>
        <Text style={styles.primaryButtonText}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tab Toggle */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'signin' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('signin')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'signin' && styles.activeTabText,
              ]}
            >
              Sign In
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'signup' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('signup')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'signup' && styles.activeTabText,
              ]}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Form Content */}
        {activeTab === 'signin' ? renderSignIn() : renderSignUp()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 4,
    marginBottom: 32,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#000000',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  formContainer: {
    flex: 1,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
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
    backgroundColor: '#FFFFFF',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#666666',
    textDecorationLine: 'underline',
  },
  primaryButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default AuthScreen;