import { MissionData } from '../types/mission.types';
import { Alert }        from '../types/alert.types';

export const INITIAL_MISSION: MissionData = {
  id: 'MSN-001',
  name: 'Missão Artemis',
  status: 'ACTIVE',
  launchDate: '2025-03-12T08:00:00Z',
  crewCount: 4,
  orbital: {
    altitude: 408,
    inclination: 51.6,
    velocity: 7.66,
    orbitalPeriod: 92.5,
  },
  sensors: {
    temperature: 22,
    pressure: 101.3,
    radiation: 12,
    humidity: 45,
  },
  energy: {
    solarPanelOutput: 320,
    batteryLevel: 78,
    powerConsumption: 210,
  },
  communication: {
    signalStrength: 87,
    latency: 320,
    dataTransferRate: 1200,
    lastContact: '2026-06-04T10:45:00Z',
  },
  updatedAt: '2026-06-04T10:45:00Z',
};

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    title: 'Radiação Elevada',
    description: 'Nível de radiação acima do limite recomendado.',
    severity: 'WARNING',
    category: 'SENSOR',
    triggeredAt: '2026-06-04T09:30:00Z',
    acknowledged: false,
    metricKey: 'sensors.radiation',
    metricValue: 52,
    threshold: 50,
  },
  {
    id: 'ALT-002',
    title: 'Bateria Baixa',
    description: 'Nível de bateria próximo ao mínimo operacional.',
    severity: 'CRITICAL',
    category: 'ENERGY',
    triggeredAt: '2026-06-04T10:10:00Z',
    acknowledged: false,
    metricKey: 'energy.batteryLevel',
    metricValue: 18,
    threshold: 20,
  },
];