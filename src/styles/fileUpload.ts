import { StyleSheet } from 'react-native';
import { colors, borderRadius, spacing, typography, commonStyles } from './common';

export const fileUploadStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...commonStyles.shadow,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  uploadButton: {
    borderWidth: 2,
    borderColor: colors.borderLight,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    padding: spacing.xxl,
    alignItems: 'center',
    backgroundColor: colors.backgroundLight,
  },
  uploadButtonText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  filePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  imagePreview: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
  },
  documentPreview: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.md,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  fileSize: {
    ...typography.caption,
  },
  removeButton: {
    padding: spacing.sm,
  },
  uploadActionButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadActionButtonText: {
    ...typography.button,
    color: colors.white,
    marginLeft: spacing.sm,
  },
  progressContainer: {
    marginTop: spacing.lg,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: borderRadius.sm,
  },
  progressText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  spinner: {
    alignSelf: 'center',
  },
});
