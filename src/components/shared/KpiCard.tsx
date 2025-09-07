// src/components/shared/KpiCard.tsx

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { TinyAreaChart } from './TinyAreaChart'; // Пример вложенного компонента

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  period: string;
  // trendData: { name: string; value: number }[]; // Опционально для микро-графика
}

export function KpiCard({ title, value, change, period }: KpiCardProps) {
  const isPositive = change >= 0;
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {/* Можно добавить иконку, если нужно */}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          <span
            className={cn(
              'flex items-center gap-1',
              isPositive ? 'text-green-600' : 'text-red-600'
            )}
          >
            {isPositive ? (
              <ArrowUp className="h-3 w-3" />
            ) : (
              <ArrowDown className="h-3 w-3" />
            )}
            {Math.abs(change)}%
          </span>
          <span className='ml-1'> {period}</span>
        </div>
        {/* Здесь можно было бы вставить микро-график, если бы были данные */}
        {/* <div className="h-10 mt-2">
            <TinyAreaChart data={trendData} positive={isPositive} />
        </div> */}
      </CardContent>
    </Card>
  );
}