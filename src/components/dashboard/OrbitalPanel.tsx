import React from 'react';
import { Card }               from '../ui/Card';
import { EditableMetricRow }  from '../ui/EditableMetricRow';
import { useMission }         from '../../context/MissionContext';
import { useSensorStatus }    from '../../hooks/useSensorStatus';

export function OrbitalPanel() {
  const { mission, updateMission } = useMission();
  const { getStatus }              = useSensorStatus();
  const o                          = mission.orbital;

  function update(field: keyof typeof o, raw: string) {
    updateMission({
      name: mission.name, status: mission.status,
      crewCount: mission.crewCount,
      orbital: { ...o, [field]: parseFloat(raw) || 0 },
    } as any);
  }

  return (
    <Card title="🛰️  Órbita">
      <EditableMetricRow label="Altitude" value={String(o.altitude)} unit="km"
        status={getStatus('orbital.altitude', o.altitude)}
        editable onChangeText={v => update('altitude', v)} />
      <EditableMetricRow label="Inclinação" value={String(o.inclination)} unit="°"
        editable onChangeText={v => update('inclination', v)} />
      <EditableMetricRow label="Velocidade" value={String(o.velocity)} unit="km/s"
        editable onChangeText={v => update('velocity', v)} />
      <EditableMetricRow label="Período Orbital" value={String(o.orbitalPeriod)} unit="min"
        editable onChangeText={v => update('orbitalPeriod', v)} />
    </Card>
  );
}