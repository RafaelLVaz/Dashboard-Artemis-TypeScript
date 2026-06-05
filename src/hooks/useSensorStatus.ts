import { THRESHOLDS } from '../constants/thresholds';

type Status = 'normal' | 'warning' | 'critical';

export function useSensorStatus() {
  function getStatus(key: string, value: number): Status {
    switch (key) {
      case 'sensors.radiation':
        return value > THRESHOLDS.sensors.radiation.max ? 'critical' : 'normal';
      case 'sensors.temperature':
        return value < THRESHOLDS.sensors.temperature.min ||
               value > THRESHOLDS.sensors.temperature.max
          ? 'warning' : 'normal';
      case 'energy.batteryLevel':
        return value < THRESHOLDS.energy.batteryLevel.min ? 'critical' : 'normal';
      case 'communication.signalStrength':
        return value < THRESHOLDS.communication.signalStrength.min ? 'warning' : 'normal';
      case 'orbital.altitude':
        return value < THRESHOLDS.orbital.altitude.min ||
               value > THRESHOLDS.orbital.altitude.max
          ? 'critical' : 'normal';
      default:
        return 'normal';
    }
  }

  return { getStatus };
}