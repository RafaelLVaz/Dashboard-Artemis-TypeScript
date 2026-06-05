import { useMission } from '../../context/MissionContext';
import { useSensorStatus } from '../../hooks/useSensorStatus';
import { Card } from '../ui/Card';
import { MetricRow } from '../ui/MetricRow';

export function CommunicationPanel() {
  const { mission } = useMission();
  const { getStatus } = useSensorStatus();
  const { communication } = mission;

  const lastContact = new Date(communication.lastContact).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Card title="📡  Comunicação">
      <MetricRow
        label="Força do Sinal"
        value={communication.signalStrength}
        unit="%"
        status={getStatus('communication.signalStrength', communication.signalStrength)}
      />
      <MetricRow
        label="Latência"
        value={communication.latency}
        unit="ms"
        status="normal"
      />
      <MetricRow
        label="Taxa de Transferência"
        value={communication.dataTransferRate}
        unit="Kbps"
        status="normal"
      />
      <MetricRow
        label="Último Contato"
        value={lastContact}
        status="normal"
      />
    </Card>
  );
}