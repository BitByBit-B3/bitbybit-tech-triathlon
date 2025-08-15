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
import authService from '../services/authService';
import { 
  commonStyles, 
  buttonStyles, 
  formStyles, 
  colors, 
  spacing, 
  typography,
  borderRadius 
} from '../styles';

const AuthScreen = () => {
  const navigation = useNavigation<RootStackScreenProps<'Auth'>['navigation']>();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  
  // Sign In form data
  const [signinData, setSigninData] = useState({
    email: '',
    password: '',
  });
  
  // Sign Up form data
  const [signupData, setSignupData] = useState({
    fullName: '',
    nic: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSigninInputChange = (field: string, value: string) => {
    setSigninData({ ...signinData, [field]: value });
  };

  const handleSignupInputChange = (field: string, value: string) => {
    setSignupData({ ...signupData, [field]: value });
  };

  const handleSignIn = async () => {
    if (!signinData.email || !signinData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const result = await authService.signInWithEmail(signinData.email, signinData.password);
      
      if (result.success) {
        navigation.navigate('Main' as never);
      } else {
        Alert.alert('Error', result.error || 'Failed to sign in');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  const handleSignUp = async () => {
    if (!signupData.fullName || !signupData.nic || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      const result = await authService.signUpWithEmail(
        signupData.email,
        signupData.password,
        signupData.fullName,
        signupData.nic
      );
      
      if (result.success) {
        navigation.navigate('Main' as never);
      } else {
        Alert.alert('Error', result.error || 'Failed to create account');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };


  const renderSignIn = () => (
    <View style={formStyles.container}>
      <View style={styles.welcomeSection}>
        <Text style={typography.h2}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to access government services</Text>
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Email</Text>
        <TextInput
          style={formStyles.input}
          value={signinData.email}
          onChangeText={(text) => handleSigninInputChange('email', text)}
          placeholder="Enter your email address"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Password</Text>
        <TextInput
          style={formStyles.input}
          value={signinData.password}
          onChangeText={(text) => handleSigninInputChange('password', text)}
          placeholder="Enter your password"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry
        />
      </View>

      <TouchableOpacity style={buttonStyles.primary} onPress={handleSignIn}>
        <Text style={buttonStyles.primaryText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );

  const renderSignUp = () => (
    <View style={formStyles.container}>
      <View style={styles.welcomeSection}>
        <Text style={typography.h2}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to access government services</Text>
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Full Name</Text>
        <TextInput
          style={formStyles.input}
          value={signupData.fullName}
          onChangeText={(text) => handleSignupInputChange('fullName', text)}
          placeholder="Enter your full name"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="words"
        />
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>NIC Number</Text>
        <TextInput
          style={formStyles.input}
          value={signupData.nic}
          onChangeText={(text) => handleSignupInputChange('nic', text)}
          placeholder="Enter your NIC number"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
        />
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Email</Text>
        <TextInput
          style={formStyles.input}
          value={signupData.email}
          onChangeText={(text) => handleSignupInputChange('email', text)}
          placeholder="Enter your email address"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Password</Text>
        <TextInput
          style={formStyles.input}
          value={signupData.password}
          onChangeText={(text) => handleSignupInputChange('password', text)}
          placeholder="Create a password"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry
        />
      </View>

      <View style={formStyles.inputContainer}>
        <Text style={formStyles.label}>Confirm Password</Text>
        <TextInput
          style={formStyles.input}
          value={signupData.confirmPassword}
          onChangeText={(text) => handleSignupInputChange('confirmPassword', text)}
          placeholder="Confirm your password"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry
        />
      </View>

      <TouchableOpacity style={buttonStyles.primary} onPress={handleSignUp}>
        <Text style={buttonStyles.primaryText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={[commonStyles.scrollContent, { paddingTop: 60, paddingBottom: spacing.xxxl, paddingHorizontal: spacing.xl }]}>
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

        {activeTab === 'signin' ? renderSignIn() : renderSignUp()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.round,
    padding: spacing.xs,
    marginBottom: spacing.xl,
    marginHorizontal: spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.round,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.black,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tabText: {
    ...typography.label,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.white,
    fontWeight: '600',
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default AuthScreen;