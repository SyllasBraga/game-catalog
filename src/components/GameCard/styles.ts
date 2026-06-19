import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

export const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md },
  pressed: { opacity: 0.86, transform: [{ scale: 0.99 }] },
  image: { width: '100%', height: 190, backgroundColor: colors.surfaceLight },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  content: { padding: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  title: { flex: 1, color: colors.text, fontSize: 20, lineHeight: 25, fontWeight: '800' },
  genres: { color: colors.primaryLight, marginTop: spacing.sm, fontSize: 13, fontWeight: '600' },
  footer: { marginTop: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ratingText: { color: colors.text, fontWeight: '700' },
  date: { color: colors.textMuted, fontSize: 12 },
});
