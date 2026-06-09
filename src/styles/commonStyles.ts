import { StyleSheet } from 'react-native'
import { colors, spacing, radii } from './theme'

export const layoutStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.screenBg,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  containerLarge: {
    flex: 1,
    padding: spacing.xxl,
  },
  scrollContent: {
    flexGrow: 1,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
})

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: radii.lg,
    padding: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
})

export const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  primaryDisabled: {
    backgroundColor: colors.textPlaceholder,
  },
  secondary: {
    backgroundColor: colors.white,
    height: 52,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderMedium,
  },
  secondaryText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  share: {
    backgroundColor: colors.success,
    height: 52,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  shareDisabled: {
    backgroundColor: '#A7F3D0',
  },
})

export const feedbackStyles = StyleSheet.create({
  infoContainer: {
    backgroundColor: colors.infoBg,
    borderColor: colors.infoBorder,
    borderWidth: 1,
    padding: spacing.md,
    borderRadius: radii.sm,
    marginBottom: spacing.lg,
  },
  infoText: {
    color: colors.infoText,
    fontSize: 14,
  },
  errorContainer: {
    backgroundColor: colors.errorBg,
    borderColor: colors.errorBorder,
    borderWidth: 1,
    padding: spacing.md,
    borderRadius: radii.sm,
    marginBottom: spacing.lg,
  },
  errorText: {
    color: colors.errorText,
    fontSize: 14,
    fontWeight: '500',
  },
})
