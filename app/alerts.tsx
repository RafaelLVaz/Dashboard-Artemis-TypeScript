import React from 'react';
import {
  ScrollView, View, Text,
  TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';
import { useRouter }      from 'expo-router';
import { AlertBanner }    from '../src/components/ui/AlertBanner';
import { useAlerts }      from '../src/context/AlertContext';
import { colors }         from '../src/theme/colors';
import { spacing }        from '../src/theme/spacing';
import { typography }     from '../src/theme/typography';

export default function AlertsScreen() {
  const { alerts, acknowledgeAlert } = useAlerts();
  const router                       = useRouter();

  const unread = alerts.filter(a => !a.acknowledged);
  const read   = alerts.filter(a => a.acknowledged);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>⚠️ Alertas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {unread.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>Não reconhecidos ({unread.length})</Text>
            {unread.map(a => (
              <AlertBanner key={a.id} alert={a} onAcknowledge={acknowledgeAlert} />
            ))}
          </>
        )}

        {read.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>Reconhecidos</Text>
            {read.map(a => (
              <AlertBanner key={a.id} alert={a} onAcknowledge={acknowledgeAlert} />
            ))}
          </>
        )}

        {alerts.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>✅ Nenhum alerta registrado.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back:  { color: colors.primary, fontSize: typography.md },
  title: { color: colors.textPrimary, fontSize: typography.lg, fontWeight: '700' },
  scroll:       { padding: spacing.md },
  sectionLabel: {
    color: colors.textDim,
    fontSize: typography.xs,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  empty:     { alignItems: 'center', marginTop: spacing.xl },
  emptyText: { color: colors.textSecondary, fontSize: typography.md },
});