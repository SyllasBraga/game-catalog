import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../constants/theme';

export const styles = StyleSheet.create({
  list: { padding: spacing.md, paddingBottom: spacing.xl, backgroundColor: colors.background },
  header: { paddingTop: spacing.sm, paddingBottom: spacing.lg },
  eyebrow: { color: colors.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.6 },
  heading: { color: colors.text, fontSize: 32, lineHeight: 37, fontWeight: '900', marginTop: spacing.sm, maxWidth: 520 },
  subtitle: { color: colors.textMuted, fontSize: 15, lineHeight: 22, marginTop: spacing.sm },
  center: { flex: 1, padding: spacing.xl, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background, gap: spacing.md },
  loadingText: { color: colors.textMuted },
  errorTitle: { color: colors.text, fontSize: 22, fontWeight: '800' },
  errorText: { color: colors.textMuted, textAlign: 'center', lineHeight: 21 },
  footer: { margin: spacing.lg },
});
