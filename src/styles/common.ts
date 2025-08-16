import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  paddingHorizontal: {
    paddingHorizontal: 16,
  },
  paddingTop: {
    paddingTop: 60,
  },
  paddingBottom: {
    paddingBottom: 24,
  },
  marginHorizontal: {
    marginHorizontal: 16,
  },
  marginBottom: {
    marginBottom: 16,
  },
  marginTop: {
    marginTop: 16,
  },
  marginVertical: {
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alignCenter: {
    alignItems: 'center',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  flex1: {
    flex: 1,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLight: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  border: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
  },
  borderRadius: {
    borderRadius: 8,
  },
  borderRadiusLarge: {
    borderRadius: 12,
  },
  borderRadiusSmall: {
    borderRadius: 4,
  },
  borderRadiusRound: {
    borderRadius: 50,
  },
});

export const colors = {
  primary: '#000000',
  secondary: '#666666',
  accent: '#007AFF',
  background: '#FFFFFF',
  backgroundLight: '#F8F9FA',
  backgroundDark: '#F5F5F5',
  backgroundGray: '#F8F8F8',
  border: '#D9D9D9',
  borderLight: '#E5E5E5',
  success: '#28A745',
  error: '#DC3545',
  warning: '#FFC107',
  info: '#007AFF',
  text: '#000000',
  textSecondary: '#666666',
  textLight: '#FFFFFF',
  white: '#FFFFFF',
  black: '#000000',
  red: '#FF4444',
  green: '#28A745',
  blue: '#007AFF',
  gray: '#CCCCCC',
  transparent: 'transparent',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 50,
};

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: colors.text,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: colors.text,
  },
  h3: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: colors.text,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: colors.text,
  },
  h5: {
    fontSize: 16,
    fontWeight: 'bold' as const,
    color: colors.text,
  },
  h6: {
    fontSize: 14,
    fontWeight: 'bold' as const,
    color: colors.text,
  },
  body: {
    fontSize: 16,
    color: colors.text,
  },
  bodySmall: {
    fontSize: 14,
    color: colors.text,
  },
  bodyLarge: {
    fontSize: 18,
    color: colors.text,
  },
  caption: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: colors.text,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.text,
  },
  buttonSmall: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: colors.text,
  },
};