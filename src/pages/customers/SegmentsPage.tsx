import { useSegments } from '@/api/hooks/useCustomers';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Loader2, ArrowUp, ArrowDown, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SegmentsPage() {
  const { data: segments, isPending } = useSegments();

  const renderContent = () => {
    if (isPending) {
      return (
        <div className="flex justify-center items-center h-80">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    if (!segments || segments.length === 0) {
      return (
        <EmptyState
          icon={Users}
          title="У вас пока нет сегментов"
          description="Сегменты помогают группировать клиентов по поведению или свойствам для персонализированных кампаний."
          actionText="Создать сегмент"
          onAction={() => alert('Переход к созданию сегмента')}
        />
      );
    }
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {segments.map(segment => (
          <Card key={segment.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {segment.type === 'ИИ-сегмент' && <BrainCircuit className="h-5 w-5 text-primary" />}
                {segment.name}
              </CardTitle>
              <CardDescription>{segment.type}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-4xl font-bold">{segment.userCount.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">пользователей в сегменте</p>
            </CardContent>
            <CardFooter>
              <div 
                className={cn('flex items-center text-sm', segment.growth >= 0 ? 'text-green-600' : 'text-red-600')}
              >
                {segment.growth >= 0 
                  ? <ArrowUp className="h-4 w-4 mr-1" />
                  : <ArrowDown className="h-4 w-4 mr-1" />}
                {Math.abs(segment.growth)}% за последние 30 дней
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <>
      {renderContent()}
    </>
  );
}