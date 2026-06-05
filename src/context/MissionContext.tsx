import React, { createContext, useContext, useEffect, useState } from 'react';
import { MissionData, MissionFormData } from '../types/mission.types';
import { INITIAL_MISSION } from '../constants/mockData';
import { storage } from '../services/storage';

interface MissionContextData {
  mission: MissionData;
  updateMission: (form: MissionFormData) => Promise<void>;
  isLoading: boolean;
}

const MissionContext = createContext<MissionContextData>({
  mission: INITIAL_MISSION,
  updateMission: async () => {},
  isLoading: true,
});

export function MissionProvider({ children }: { children: React.ReactNode }) {
  const [mission, setMission] = useState<MissionData>(INITIAL_MISSION);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const saved = await storage.get<MissionData>(storage.KEYS.MISSION);
        if (saved && saved.status) setMission(saved);
      } catch {
        // mantém INITIAL_MISSION se storage falhar
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  async function updateMission(form: MissionFormData) {
    const updated: MissionData = {
      ...mission,
      ...form,
      updatedAt: new Date().toISOString(),
    };
    setMission(updated);
    await storage.set(storage.KEYS.MISSION, updated);
  }

  return (
    <MissionContext.Provider value={{ mission, updateMission, isLoading }}>
      {children}
    </MissionContext.Provider>
  );
}

export const useMission = () => useContext(MissionContext);