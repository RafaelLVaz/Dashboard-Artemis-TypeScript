import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Alert } from '../../types/alert.types';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

interface AlertBannerProps {
  alert: Alert;
  onAcknowledge: (id: string) => void;
}

const severityColor: Record<Alert['severity'], string> = {
  INFO:     colors.info,
  WARNING:  colors.warning,
  CRITICAL: colors.critical,
};

export function AlertBanner({ alert, onAcknowledge }: AlertBannerProps) {
  const borderColor = severityColor[alert.severity];

  return (
    <View style={[styles.container, { borderLeftColor: borderColor }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: borderColor }]}>
          {alert.title}
        </Text>
        <Text style={styles.description}>{alert.description}</Text>
      </View>
      {!alert.acknowledged && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => onAcknowledge(alert.id)}
        >
          <Text style={styles.buttonText}>OK</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceAlt,
    borderLeftWidth: 3,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    fontSize: typography.sm,
    fontWeight: '700',
    marginBottom: 2,
  },
  description: {
    color: colors.textSecondary,
    fontSize: typography.xs,
  },
  button: {
    backgroundColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  buttonText: {
    color: colors.textPrimary,
    fontSize: typography.xs,
    fontWeight: '700',
  },
});