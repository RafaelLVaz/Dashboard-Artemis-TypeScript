import React from 'react';
import { Text } from 'react-native';
import { Tabs }       from 'expo-router';
import { colors }     from '@/src/theme/colors';
import { typography } from '@/src/theme/typography';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textDim,
        tabBarLabelStyle: {
          fontSize: typography.xs,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="🛰️" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mission"
        options={{
          title: 'Missão',
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="📋" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{ href: null }}
      />
    </Tabs>
  );
}

function TabIcon({ symbol, color }: { symbol: string; color: string }) {
  return (
    <Text style={{ fontSize: 20, opacity: color === colors.primary ? 1 : 0.4 }}>
      {symbol}
    </Text>
  );
}