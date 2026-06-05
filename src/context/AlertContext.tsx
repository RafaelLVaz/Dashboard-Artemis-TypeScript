import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Alert } from '../types/alert.types';
import { MissionData } from '../types/mission.types';
import { INITIAL_ALERTS } from '../constants/mockData';
import { THRESHOLDS } from '../constants/thresholds';
import { storage } from '../services/storage';

interface AlertContextData {
  alerts: Alert[];
  unreadCount: number;
  acknowledgeAlert: (id: string) => void;
  checkAndGenerateAlerts: (mission: MissionData) => void;
}

const AlertContext = createContext({} as AlertContextData);

export function AlertProvider({ children }: { children: React.ReactNode }) {
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const alertsRef = useRef(alerts);

  useEffect(() => {
    alertsRef.current = alerts;
  }, [alerts]);

  useEffect(() => {
    async function load() {
      const saved = await storage.get<Alert[]>(storage.KEYS.ALERTS);
      if (saved) setAlerts(saved);
    }
    load();
  }, []);

  async function save(updated: Alert[]) {
    setAlerts(updated);
    await storage.set(storage.KEYS.ALERTS, updated);
  }

  function acknowledgeAlert(id: string) {
    const updated = alertsRef.current.map(a =>
      a.id === id ? { ...a, acknowledged: true } : a
    );
    save(updated);
  }

  function checkAndGenerateAlerts(mission: MissionData) {
    const current = alertsRef.current;
    const now = new Date().toISOString();

    const checks: Array<{
      condition: boolean;
      key: string;
      value: number;
      threshold: number;
      title: string;
      description: string;
      category: Alert['category'];
      severity: Alert['severity'];
    }> = [
      {
        condition: mission.sensors.temperature > 1000,
        key: 'sensors.temperature',
        value: mission.sensors.temperature,
        threshold: 1000,
        title: 'Temperatura Crítica',
        description: 'Temperatura dos sensores acima de 1000°C.',
        category: 'SENSOR',
        severity: 'CRITICAL',
      },
      {
        condition: mission.sensors.radiation > THRESHOLDS.sensors.radiation.max,
        key: 'sensors.radiation',
        value: mission.sensors.radiation,
        threshold: THRESHOLDS.sensors.radiation.max,
        title: 'Radiação Elevada',
        description: 'Nível de radiação acima do limite.',
        category: 'SENSOR',
        severity: 'WARNING',
      },
      {
        condition: mission.energy.batteryLevel < THRESHOLDS.energy.batteryLevel.min,
        key: 'energy.batteryLevel',
        value: mission.energy.batteryLevel,
        threshold: THRESHOLDS.energy.batteryLevel.min,
        title: 'Bateria Crítica',
        description: 'Nível de bateria abaixo do mínimo operacional.',
        category: 'ENERGY',
        severity: 'CRITICAL',
      },
      {
        condition: mission.communication.signalStrength < THRESHOLDS.communication.signalStrength.min,
        key: 'communication.signalStrength',
        value: mission.communication.signalStrength,
        threshold: THRESHOLDS.communication.signalStrength.min,
        title: 'Sinal Fraco',
        description: 'Força do sinal abaixo do mínimo.',
        category: 'COMMUNICATION',
        severity: 'WARNING',
      },
      {
        condition:
          mission.orbital.altitude < THRESHOLDS.orbital.altitude.min ||
          mission.orbital.altitude > THRESHOLDS.orbital.altitude.max,
        key: 'orbital.altitude',
        value: mission.orbital.altitude,
        threshold: THRESHOLDS.orbital.altitude.min,
        title: 'Altitude Anormal',
        description: 'Altitude fora da faixa operacional segura.',
        category: 'ORBITAL',
        severity: 'CRITICAL',
      },
    ];

    const resolvedKeys = checks
      .filter(c => !c.condition)
      .map(c => c.key);

    const filtered = current.filter(a =>
      a.acknowledged || !resolvedKeys.includes(a.metricKey ?? '')
    );

    const newAlerts: Alert[] = [];
    checks.forEach(check => {
      if (!check.condition) return;
      const alreadyActive = filtered.some(
        a => a.metricKey === check.key && !a.acknowledged
      );
      if (alreadyActive) return;
      newAlerts.push({
        id: `ALT-${Date.now()}-${check.key}`,
        title: check.title,
        description: check.description,
        severity: check.severity,
        category: check.category,
        triggeredAt: now,
        acknowledged: false,
        metricKey: check.key,
        metricValue: check.value,
        threshold: check.threshold,
      });
    });

    const final = [...newAlerts, ...filtered];

    const changed =
      final.length !== current.length ||
      final.some((a, i) => a.id !== current[i]?.id);

    if (changed) save(final);
  }

  const unreadCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <AlertContext.Provider value={{ alerts, unreadCount, acknowledgeAlert, checkAndGenerateAlerts }}>
      {children}
    </AlertContext.Provider>
  );
}

export const useAlerts = () => useContext(AlertContext);