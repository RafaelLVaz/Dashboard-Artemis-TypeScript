export type MissionStatus = 'ACTIVE' | 'STANDBY' | 'CRITICAL' | 'OFFLINE';

export interface OrbitalData {
  altitude: number;        // km
  inclination: number;     // graus (0–180)
  velocity: number;        // km/s
  orbitalPeriod: number;   // minutos
}

export interface SensorData {
  temperature: number;     // °C
  pressure: number;        // hPa
  radiation: number;       // µSv/h
  humidity: number;        // % (0–100)
}

export interface EnergyData {
  solarPanelOutput: number;  // Watts
  batteryLevel: number;      // % (0–100)
  powerConsumption: number;  // Watts
}

export interface CommunicationData {
  signalStrength: number;    // % (0–100)
  latency: number;           // ms
  dataTransferRate: number;  // Kbps
  lastContact: string;       // ISO 8601
}

export interface MissionData {
  id: string;
  name: string;
  status: MissionStatus;
  launchDate: string;          // ISO 8601
  crewCount: number;           // 1–10
  orbital: OrbitalData;
  sensors: SensorData;
  energy: EnergyData;
  communication: CommunicationData;
  updatedAt: string;           // ISO 8601
}

export type MissionFormData = Pick<MissionData,
  'name' | 'status' | 'crewCount'
> & {
  orbital: OrbitalData;
  sensors?: SensorData;
  energy?: EnergyData;
};