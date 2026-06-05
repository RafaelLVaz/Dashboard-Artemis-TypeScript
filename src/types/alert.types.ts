export type AlertSeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export type AlertCategory =
  | 'SENSOR'
  | 'ENERGY'
  | 'COMMUNICATION'
  | 'ORBITAL';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  category: AlertCategory;
  triggeredAt: string;       // ISO 8601
  acknowledged: boolean;
  metricKey: string;         // ex: "sensors.temperature"
  metricValue: number;       // valor que disparou o alerta
  threshold: number;         // limite configurado
}

export interface AlertThresholds {
  sensors: {
    temperature: { min: number; max: number };   // ex: -40 / 80 °C
    radiation: { max: number };                  // ex: 50 µSv/h
    pressure: { min: number; max: number };
  };
  energy: {
    batteryLevel: { min: number };               // ex: 20%
    solarPanelOutput: { min: number };
  };
  communication: {
    signalStrength: { min: number };             // ex: 15%
    latency: { max: number };                    // ex: 2000ms
  };
  orbital: {
    altitude: { min: number; max: number };      // ex: 350 / 450 km
  };
}