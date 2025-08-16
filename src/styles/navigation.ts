import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius } from './common';

export const navigationStyles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxl,
    paddingTop: spacing.xl,
  },
  backButton: {
    marginRight: spacing.lg,
    padding: spacing.sm,
  },
  title: {
    ...typography.h2,
  },
  titleLarge: {
    ...typography.h1,
  },
  titleMedium: {
    ...typography.h3,
  },
  titleSmall: {
    ...typography.h4,
  },
  description: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },
  submitSection: {
    marginTop: spacing.xxxl,
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 200,
  },
  submitButtonDisabled: {
    backgroundColor: colors.gray,
  },
  submitButtonText: {
    ...typography.button,
    color: colors.white,
    marginLeft: spacing.sm,
  },
  helpText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },
  dividerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginHorizontal: spacing.md,
  },
});
