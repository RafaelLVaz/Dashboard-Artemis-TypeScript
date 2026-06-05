import { Link, Stack } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { colors }     from '../src/theme/colors';
import { typography } from '../src/theme/typography';
import { spacing }    from '../src/theme/spacing';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Não encontrado' }} />
      <View style={styles.container}>
        <Text style={styles.icon}>🌌</Text>
        <Text style={styles.title}>Sinal perdido.</Text>
        <Text style={styles.sub}>Esta rota não existe na missão.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>← Voltar ao Dashboard</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  icon:  { fontSize: 48, marginBottom: spacing.md },
  title: { color: colors.textPrimary, fontSize: typography.xl, fontWeight: '700' },
  sub:   { color: colors.textSecondary, fontSize: typography.sm, marginTop: spacing.xs },
  link:  { marginTop: spacing.lg },
  linkText: { color: colors.primary, fontSize: typography.md },
});