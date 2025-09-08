import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, TrendingUp, Users, UserX, BarChart } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import type { ScenarioPrediction } from '@/api/types';

interface StatProps {
  icon: React.ElementType;
  value: string;
  label: string;
}

const Stat = ({ icon: Icon, value, label }: StatProps) => (
  <div className="flex items-center gap-3">
    <div className="p-2 bg-slate-100 rounded-md">
      <Icon className="h-5 w-5 text-slate-600" />
    </div>
    <div>
      <p className="font-bold text-lg">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  </div>
);


interface PredictionPanelProps {
  onPredict: () => void;
  prediction: ScenarioPrediction | null;
  isPredicting: boolean;
}

export function PredictionPanel({ onPredict, prediction, isPredicting }: PredictionPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Прогнозирование исхода (ИИ)
        </CardTitle>
        <CardDescription>
          Спрогнозируйте потенциальные результаты вашего сценария перед запуском.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isPredicting ? (
          <div className="text-center py-10">
            <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
            <p className="mt-4 text-muted-foreground">Симулируем прохождение аудитории... Это может занять до 30 секунд.</p>
          </div>
        ) : prediction ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Stat icon={Users} value={prediction.estimatedReach.toLocaleString()} label="Охват" />
              <Stat icon={TrendingUp} value={prediction.estimatedConversions.toLocaleString()} label="Конверсии" />
              <Stat icon={BarChart} value={formatCurrency(prediction.estimatedRevenue)} label="Доход" />
              <Stat icon={UserX} value={prediction.estimatedUnsubscribes.toLocaleString()} label="Отписки" />
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border">
              <p className="text-sm font-semibold">Инсайт от ИИ:</p>
              <p className="text-sm text-muted-foreground mt-1">{prediction.insight}</p>
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="mb-4">Нажмите, чтобы запустить ИИ-симуляцию на основе текущей структуры сценария.</p>
            <Button onClick={onPredict}>
                <Sparkles className="mr-2 h-4 w-4" />
                Спрогнозировать результат
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}