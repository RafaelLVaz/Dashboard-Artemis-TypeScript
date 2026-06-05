import React, { useEffect } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SensorPanel }        from '../../src/components/dashboard/SensorPanel';
import { EnergyPanel }        from '../../src/components/dashboard/EnergyPanel';
import { OrbitalPanel }       from '../../src/components/dashboard/OrbitalPanel';
import { CommunicationPanel } from '../../src/components/dashboard/CommunicationPanel';
import { StatusBadge }        from '../../src/components/ui/StatusBadge';
import { useMission }         from '../../src/context/MissionContext';
import { useAlerts }          from '../../src/context/AlertContext';
import { colors }             from '../../src/theme/colors';
import { spacing }            from '../../src/theme/spacing';
import { typography }         from '../../src/theme/typography';

export default function DashboardScreen() {
  const { mission, isLoading }                 = useMission();
  const { unreadCount, checkAndGenerateAlerts } = useAlerts();
  const router                                  = useRouter();

  useEffect(() => {
    if (!isLoading) checkAndGenerateAlerts(mission);
  }, [mission, isLoading]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.loadingText}>⏳ Conectando à missão...</Text>
      </SafeAreaView>
    );
  }

  const statusVariant =
    mission.status === 'CRITICAL' ? 'critical' :
    mission.status === 'STANDBY'  ? 'warning'  :
    mission.status === 'OFFLINE'  ? 'critical' : 'normal';

  return (
    <SafeAreaView style={styles.safe}>

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerIcon}>🚀</Text>
          <View>
            <Text style={styles.headerTitle}>Missão Artemis</Text>
            <Text style={styles.headerSub}>
              ID: {mission.id}  ·  Tripulação: {mission.crewCount} astronautas
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <StatusBadge label={mission.status} variant={statusVariant} />

          {unreadCount > 0 && (
            <TouchableOpacity
              style={styles.alertButton}
              onPress={() => router.push('/alerts')}
            >
              <Text style={styles.alertIcon}>⚠️</Text>
              <View style={styles.alertCountBubble}>
                <Text style={styles.alertCountText}>{unreadCount}</Text>
              </View>
              <Text style={styles.alertLabel}>ALERTAS</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── PAINÉIS ── */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          <View style={styles.col}>
            <SensorPanel />
            <OrbitalPanel />
          </View>
          <View style={styles.col}>
            <EnergyPanel />
            <CommunicationPanel />
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:    { flex: 1, backgroundColor: colors.background },
  centered: {
    flex: 1, backgroundColor: colors.background,
    justifyContent: 'center', alignItems: 'center',
  },
  loadingText: { color: colors.textSecondary, fontSize: typography.md },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  headerIcon: {
    fontSize: 44,
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: typography.xxl,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerSub: {
    color: colors.textDim,
    fontSize: typography.sm,
    marginTop: 2,
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },

  // Badge de alertas
  alertButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D0F0F',
    borderWidth: 1,
    borderColor: colors.critical,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  alertIcon: { fontSize: 20 },
  alertCountBubble: {
    backgroundColor: colors.critical,
    borderRadius: 10,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  alertCountText: {
    color: '#fff',
    fontSize: typography.xs,
    fontWeight: '800',
  },
  alertLabel: {
    color: colors.critical,
    fontSize: typography.xs,
    fontWeight: '800',
    letterSpacing: 1,
  },

  // Grid de painéis lado a lado
  scroll: { padding: spacing.md },
  grid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  col: {
    flex: 1,
  },
});