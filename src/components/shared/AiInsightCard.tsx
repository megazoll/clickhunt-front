import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';
import type { AiInsight } from '@/api/types';

const insightIcons = {
  growth: TrendingUp,
  warning: AlertTriangle,
  opportunity: Lightbulb,
};

const insightColors = {
  growth: 'border-green-500/50 bg-green-500/5',
  warning: 'border-red-500/50 bg-red-500/5',
  opportunity: 'border-blue-500/50 bg-blue-500/5',
};

export function AiInsightCard({ insight }: { insight: AiInsight }) {
  const Icon = insightIcons[insight.type];
  const colorClass = insightColors[insight.type];

  return (
    <Card className={colorClass}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <Icon className="h-5 w-5 mt-1 flex-shrink-0" />
          <div>
            <CardTitle>{insight.title}</CardTitle>
            <CardDescription className="mt-1">{insight.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="p-3 bg-background rounded-md">
          <p className="text-sm font-semibold">Рекомендация:</p>
          <p className="text-sm text-muted-foreground mt-1">{insight.recommendation}</p>
          <Button size="sm" className="mt-3">Применить</Button>
        </div>
      </CardContent>
    </Card>
  );
}