import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import type { Anomaly } from '@/api/types';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export function AnomalyAlert({ anomaly }: { anomaly: Anomaly }) {
  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Обнаружена аномалия!</AlertTitle>
      <AlertDescription>
        Метрика "{anomaly.metric}" резко упала до <b>{anomaly.currentValue}</b> (ожидалось {anomaly.expectedValue}).
        <span className="text-xs text-muted-foreground ml-2">
          ({format(new Date(anomaly.timestamp), "HH:mm", { locale: ru })})
        </span>
      </AlertDescription>
    </Alert>
  );
}