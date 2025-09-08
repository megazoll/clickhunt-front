import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { CustomerPredictions } from '@/api/types';

interface PredictionGaugeProps {
  title: string;
  value: number; // 0-100
  description: string;
  isWarning?: boolean;
}

function PredictionGauge({ title, value, description, isWarning = false }: PredictionGaugeProps) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <p className="text-sm font-medium">{title}</p>
        <p className={cn("text-sm font-semibold", isWarning ? 'text-red-500' : 'text-green-600')}>{value}%</p>
      </div>
      <Progress value={value} className={cn(isWarning ? '[&>div]:bg-red-500' : '[&>div]:bg-green-600', "h-2")} />
      <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </div>
  );
}

export function PredictionCard({ predictions }: { predictions: CustomerPredictions }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Предиктивные метрики (ИИ)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <PredictionGauge
          title="Вероятность покупки"
          value={predictions.purchaseProbability}
          description="Вероятность совершения покупки в ближайшие 7 дней."
        />
        <PredictionGauge
          title="Риск оттока"
          value={predictions.churnRisk}
          description="Вероятность того, что клиент перестанет быть активным."
          isWarning={predictions.churnRisk > 70}
        />
        <div className="pt-4 border-t">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium">Прогнозируемая LTV</p>
            <p className="text-lg font-bold text-primary">₽{predictions.predictedLtv.toLocaleString()}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Ожидаемая пожизненная ценность клиента
          </p>
        </div>
      </CardContent>
    </Card>
  );
}