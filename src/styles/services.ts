import { StyleSheet } from 'react-native';
import { colors, spacing, typography, borderRadius, commonStyles } from './common';

export const servicesStyles = StyleSheet.create({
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
    ...commonStyles.shadowLight,
  },
  tabText: {
    ...typography.label,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.white,
    fontWeight: '600',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  serviceCard: {
    width: '45%',
    height: 160,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...commonStyles.shadow,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    marginHorizontal: spacing.xs,
  },
  lastCard: {
    alignSelf: 'flex-start',
  },
  serviceIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  serviceTitle: {
    ...typography.label,
    textAlign: 'center',
  },
  activeServicesContainer: {
    marginTop: spacing.lg,
  },
  activeServiceCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...commonStyles.shadow,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeServiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  activeServiceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activeServiceInfo: {
    flex: 1,
  },
  activeServiceTitle: {
    ...typography.label,
    marginBottom: spacing.xs,
  },
  activeServiceSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  activeServiceStatus: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: spacing.md,
    backgroundColor: colors.backgroundLight,
  },
  activeServiceStatusText: {
    ...typography.caption,
    fontWeight: '600',
  },
  statusPending: {
    backgroundColor: '#FFF3CD',
  },
  statusInProgress: {
    backgroundColor: '#D1ECF1',
  },
  statusCompleted: {
    backgroundColor: '#D4EDDA',
  },
  statusTextPending: {
    color: '#856404',
  },
  statusTextInProgress: {
    color: '#0C5460',
  },
  statusTextCompleted: {
    color: '#155724',
  },
});
