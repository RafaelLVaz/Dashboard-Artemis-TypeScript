import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type BadgeVariant = 'normal' | 'warning' | 'critical' | 'info';

interface StatusBadgeProps {
  label: string;
  variant: BadgeVariant;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  normal:   { bg: colors.primaryDim,  text: colors.primary   },
  warning:  { bg: '#422006',          text: colors.warning   },
  critical: { bg: '#3B0F0F',          text: colors.critical  },
  info:     { bg: '#1E1B4B',          text: colors.info      },
};

export function StatusBadge({ label, variant }: StatusBadgeProps) {
  const { bg, text } = variantColors[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: typography.xs,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});