import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors }     from '../../theme/colors';
import { spacing }    from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Status = 'normal' | 'warning' | 'critical';

const statusColor: Record<Status, string> = {
  normal:   colors.success,
  warning:  colors.warning,
  critical: colors.critical,
};

interface EditableMetricRowProps {
  label: string;
  value: string;
  unit?: string;
  status?: Status;
  editable?: boolean;
  onChangeText?: (v: string) => void;
}

export function EditableMetricRow({
  label, value, unit, status = 'normal', editable = false, onChangeText,
}: EditableMetricRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        {editable ? (
          <TextInput
            style={[styles.input, { color: statusColor[status] }]}
            value={value}
            onChangeText={onChangeText}
            keyboardType="numeric"
            selectTextOnFocus
          />
        ) : (
          <Text style={[styles.value, { color: statusColor[status] }]}>{value}</Text>
        )}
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
    flex: 1,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: typography.md,
    fontWeight: '600',
  },
  input: {
    fontSize: typography.md,
    fontWeight: '600',
    textAlign: 'right',
    minWidth: 64,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
    paddingBottom: 1,
  },
  unit: {
    color: colors.textDim,
    fontSize: typography.xs,
  },
});