import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar, View, ActivityIndicator } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';

// Import screens
import AuthScreen from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import ChatScreen from './src/screens/ChatScreen';
import ChangePasswordScreen from './src/screens/ChangePasswordScreen';
import DocumentsScreen from './src/screens/DocumentsScreen';
import VehicleInfoScreen from './src/screens/VehicleInfoScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import PasswordResetScreen from './src/screens/PasswordResetScreen';
import EmailVerificationScreen from './src/screens/EmailVerificationScreen';
import DSAppointmentScreen from './src/screens/DSAppointmentScreen';
import DSAppointmentSuccessScreen from './src/screens/DSAppointmentSuccessScreen';
import CertificateCopyScreen from './src/screens/CertificateCopyScreen';
import CertificateCopySuccessScreen from './src/screens/CertificateCopySuccessScreen';
import VehicleLicenseScreen from './src/screens/VehicleLicenseScreen';
import TrafficFinesScreen from './src/screens/TrafficFinesScreen';
import VehicleLicenseSuccessScreen from './src/screens/VehicleLicenseSuccessScreen';
import SignupDocumentsScreen from './src/screens/SignupDocumentsScreen';
import UpdateProfileScreen from './src/screens/UpdateProfileScreen';
import CompleteProfileScreen from './src/screens/CompleteProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main tab navigator for authenticated users
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5E5',
          height: 80,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#666666',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" color={color} size={18} />,
        }}
      />
      <Tab.Screen 
        name="Services" 
        component={ServicesScreen}
        options={{
          tabBarLabel: 'Services',
          tabBarIcon: ({ color }) => <Feather name="grid" color={color} size={18} />,
        }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{
          tabBarLabel: 'Chat',
          tabBarIcon: ({ color }) => <Feather name="message-circle" color={color} size={18} />,
        }}
      />
      <Tab.Screen 
        name="Documents" 
        component={DocumentsScreen}
        options={{
          tabBarLabel: 'Documents',
          tabBarIcon: ({ color }) => <Feather name="file-text" color={color} size={18} />,
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color }) => <Feather name="settings" color={color} size={18} />,
        }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Stack.Navigator 
        screenOptions={{
          headerShown: false,
        }}
      >
        {user ? (
          // User is authenticated
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
            <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="PasswordReset" component={PasswordResetScreen} />
            <Stack.Screen name="EmailVerification" component={EmailVerificationScreen} />
            <Stack.Screen name="SignupDocuments" component={SignupDocumentsScreen} />
            <Stack.Screen name="VehicleInfo" component={VehicleInfoScreen} />
            <Stack.Screen name="DSAppointment" component={DSAppointmentScreen} />
            <Stack.Screen name="DSAppointmentSuccess" component={DSAppointmentSuccessScreen} />
            <Stack.Screen name="CertificateCopy" component={CertificateCopyScreen} />
            <Stack.Screen name="CertificateCopySuccess" component={CertificateCopySuccessScreen} />
            <Stack.Screen name="VehicleLicense" component={VehicleLicenseScreen} />
            <Stack.Screen name="VehicleLicenseSuccess" component={VehicleLicenseSuccessScreen} />
            <Stack.Screen name="TrafficFines" component={TrafficFinesScreen} />
            <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} />
          </>
        ) : (
          // User is not authenticated
          <Stack.Screen name="Auth" component={AuthScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}

export default App;
