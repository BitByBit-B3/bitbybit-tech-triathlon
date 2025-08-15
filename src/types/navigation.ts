import type { NavigatorScreenParams } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type TabParamList = {
  Home: undefined;
  Services: undefined;
  Chat: undefined;
  Documents: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<TabParamList>;
  CompleteProfile: { uid: string; email: string };
  ChangePassword: undefined;
  Profile: undefined;
  Notifications: undefined;
  PasswordReset: undefined;
  EmailVerification: undefined;
  SignupDocuments: undefined;
  VehicleInfo: undefined;
  DSAppointment: undefined;
  DSAppointmentSuccess: undefined;
  CertificateCopy: undefined;
  CertificateCopySuccess: undefined;
  VehicleLicense: undefined;
  VehicleLicenseSuccess: undefined;
  TrafficFines: undefined;
  UpdateProfile: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = 
  StackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = 
  BottomTabScreenProps<TabParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}