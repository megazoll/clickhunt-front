import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, AlertTriangle, Zap, Users } from 'lucide-react';
import type { SmartSignal } from '@/api/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const signalMeta = {
  intent: { icon: ShoppingCart, color: 'border-blue-500/50 bg-blue-500/5', action: 'Создать сегмент' },
  problem: { icon: AlertTriangle, color: 'border-red-500/50 bg-red-500/5', action: 'Посмотреть события' },
  viral: { icon: Zap, color: 'border-green-500/50 bg-green-500/5', action: 'Открыть статью' },
};

export function SignalCard({ signal }: { signal: SmartSignal }) {
  const meta = signalMeta[signal.type];
  const Icon = meta.icon;

  return (
    <Card className={cn("transition-all hover:shadow-md", meta.color)}>
      <CardHeader>
        <div className="flex items-start gap-4">
          <Icon className="h-6 w-6 mt-1 flex-shrink-0" />
          <div>
            <CardTitle>{signal.title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Обнаружено: {format(new Date(signal.timestamp), "d MMMM, HH:mm", { locale: ru })}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p>{signal.description}</p>
      </CardContent>
      <CardFooter>
        <div className="w-full p-4 bg-background rounded-lg border">
          <p className="text-sm font-semibold">Рекомендация ИИ:</p>
          <p className="text-sm text-muted-foreground mt-1 mb-4">{signal.recommendation}</p>
          <div className="flex items-center justify-between">
            <Button>{meta.action}</Button>
            <div className="flex items-center text-sm text-muted-foreground">
              <Users className="h-4 w-4 mr-2" />
              {signal.relatedUserCount} пользователей затронуто
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}