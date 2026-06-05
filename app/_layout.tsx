import React from 'react';
import { Stack } from 'expo-router';
import { MissionProvider } from '../src/context/MissionContext';
import { AlertProvider }   from '../src/context/AlertContext';

export default function RootLayout() {
  return (
    <MissionProvider>
      <AlertProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="alerts"      options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </AlertProvider>
    </MissionProvider>
  );
}