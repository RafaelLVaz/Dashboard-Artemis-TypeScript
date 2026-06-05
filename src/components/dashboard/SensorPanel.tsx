import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Card }            from '../ui/Card';
import { useMission }      from '../../context/MissionContext';
import { useSensorStatus } from '../../hooks/useSensorStatus';
import { colors }          from '../../theme/colors';
import { spacing }         from '../../theme/spacing';
import { typography }      from '../../theme/typography';

export function SensorPanel() {
  const { mission, updateMission } = useMission();
  const { getStatus }              = useSensorStatus();
  const { sensors }                = mission;

  function handleChange(field: keyof typeof sensors, raw: string) {
    const value = parseFloat(raw) || 0;
    updateMission({
      name: mission.name,
      status: mission.status,
      crewCount: mission.crewCount,
      orbital: mission.orbital,
      sensors: { ...sensors, [field]: value },
    } as any);
  }

  return (
    <Card title="⚗️  Sensores">
      <EditableMetric
        label="Temperatura"
        value={String(sensors.temperature)}
        unit="°C"
        status={getStatus('sensors.temperature', sensors.temperature)}
        onChangeText={v => handleChange('temperature', v)}
      />
      <EditableMetric
        label="Pressão"
        value={String(sensors.pressure)}
        unit="hPa"
        status={getStatus('sensors.pressure', sensors.pressure)}
        onChangeText={v => handleChange('pressure', v)}
      />
      <EditableMetric
        label="Radiação"
        value={String(sensors.radiation)}
        unit="µSv/h"
        status={getStatus('sensors.radiation', sensors.radiation)}
        onChangeText={v => handleChange('radiation', v)}
      />
      <EditableMetric
        label="Umidade"
        value={String(sensors.humidity)}
        unit="%"
        status="normal"
        onChangeText={v => handleChange('humidity', v)}
      />
    </Card>
  );
}

type Status = 'normal' | 'warning' | 'critical';

const statusColor: Record<Status, string> = {
  normal:   colors.success,
  warning:  colors.warning,
  critical: colors.critical,
};

function EditableMetric({
  label, value, unit, status = 'normal', onChangeText,
}: {
  label: string;
  value: string;
  unit?: string;
  status?: Status;
  onChangeText: (v: string) => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={[styles.input, { color: statusColor[status] }]}
          value={value}
          onChangeText={onChangeText}
          keyboardType="numeric"
          selectTextOnFocus
        />
        {unit ? <Text style={[styles.unit, { color: statusColor[status] }]}>{unit}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.xs,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.sm,
    flex: 1,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  input: {
    fontSize: typography.md,
    fontWeight: '600',
    textAlign: 'right',
    minWidth: 60,
    paddingHorizontal: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  unit: {
    fontSize: typography.sm,
    fontWeight: '500',
    minWidth: 36,
  },
});