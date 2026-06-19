import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../constants/theme';

export const styles = StyleSheet.create({
  list: { padding: spacing.md, backgroundColor: colors.background, flexGrow: 1 },
  emptyList: { justifyContent: 'center' },
  count: { color: colors.textMuted, marginBottom: spacing.md },
  empty: { alignItems: 'center', padding: spacing.xl, gap: spacing.sm },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: spacing.sm, textAlign: 'center' },
  text: { color: colors.textMuted, lineHeight: 21, textAlign: 'center' },
});
