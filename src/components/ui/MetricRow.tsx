import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type MetricStatus = 'normal' | 'warning' | 'critical';

interface MetricRowProps {
  label: string;
  value: string | number;
  unit?: string;
  status?: MetricStatus;
}

const statusColor: Record<MetricStatus, string> = {
  normal:   colors.success,
  warning:  colors.warning,
  critical: colors.critical,
};

export function MetricRow({ label, value, unit, status = 'normal' }: MetricRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: statusColor[status] }]}>
          {value}
        </Text>
        {unit && <Text style={styles.unit}> {unit}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.sm,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: typography.md,
    fontWeight: '600',
  },
  unit: {
    color: colors.textDim,
    fontSize: typography.xs,
  },
});