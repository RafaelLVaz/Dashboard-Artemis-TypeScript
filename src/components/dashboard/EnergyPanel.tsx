import React from 'react';
import { Card }               from '../ui/Card';
import { EditableMetricRow }  from '../ui/EditableMetricRow';
import { useMission }         from '../../context/MissionContext';
import { useSensorStatus }    from '../../hooks/useSensorStatus';

export function EnergyPanel() {
  const { mission, updateMission } = useMission();
  const { getStatus }              = useSensorStatus();
  const e                          = mission.energy;

  function update(field: keyof typeof e, raw: string) {
    updateMission({
      name: mission.name, status: mission.status,
      crewCount: mission.crewCount, orbital: mission.orbital,
      energy: { ...e, [field]: parseFloat(raw) || 0 },
    } as any);
  }

  return (
    <Card title="⚡  Energia">
      <EditableMetricRow label="Nível da Bateria" value={String(e.batteryLevel)} unit="%"
        status={getStatus('energy.batteryLevel', e.batteryLevel)}
        editable onChangeText={v => update('batteryLevel', v)} />
      <EditableMetricRow label="Painel Solar" value={String(e.solarPanelOutput)} unit="W"
        editable onChangeText={v => update('solarPanelOutput', v)} />
      <EditableMetricRow label="Consumo" value={String(e.powerConsumption)} unit="W"
        editable onChangeText={v => update('powerConsumption', v)} />
    </Card>
  );
}