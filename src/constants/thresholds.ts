import { AlertThresholds } from '../types/alert.types';

export const THRESHOLDS: AlertThresholds = {
  sensors: {
    temperature: { min: -100,  max: 1000  },
    radiation:   { max: 50             },
    pressure:    { min: 80,   max: 120 },
  },
  energy: {
    batteryLevel:      { min: 20  },
    solarPanelOutput:  { min: 100 },
  },
  communication: {
    signalStrength: { min: 15   },
    latency:        { max: 2000 },
  },
  orbital: {
    altitude: { min: 350, max: 450 },
  },
};