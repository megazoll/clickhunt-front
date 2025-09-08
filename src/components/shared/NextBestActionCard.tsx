import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mail, Rocket, Sparkles } from 'lucide-react';
import { useNextBestAction } from '@/api/hooks/useCustomers';

const actionMeta = {
  send_email: { icon: Mail, label: 'Отправить Email' },
  add_to_scenario: { icon: Rocket, label: 'Запустить сценарий' },
  show_widget: { icon: Sparkles, label: 'Показать виджет' },
  no_action: { icon: Sparkles, label: 'Действие' },
};

interface NextBestActionCardProps {
  customerId: string;
}

export function NextBestActionCard({ customerId }: NextBestActionCardProps) {
  // Мы используем хук прямо внутри компонента
  const { data: action, isPending, isError } = useNextBestAction(customerId);

  if (isPending) {
    return (
      <Card className="flex items-center justify-center h-48">
        <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary"/>
            <p className="text-sm text-muted-foreground mt-2">Анализируем данные...</p>
        </div>
      </Card>
    );
  }

  if (isError || !action || action.actionType === 'no_action') {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Следующее лучшее действие (ИИ)</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">На данный момент ИИ не нашел очевидных действий для этого клиента. Проверьте позже.</p>
            </CardContent>
        </Card>
    );
  }

  const meta = actionMeta[action.actionType];
  const Icon = meta.icon;

  return (
    <Card className="border-primary/50 bg-primary/5">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Следующее лучшее действие
                </CardTitle>
                <CardDescription className="mt-1">Рекомендация от ИИ</CardDescription>
            </div>
            <Badge variant="default">{action.confidence}% уcпех</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="font-semibold text-lg">{action.title}</h3>
        <p className="text-sm text-muted-foreground mt-2">{action.description}</p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <p className="text-sm font-semibold">Прогнозируемый результат: <span className="text-green-600 font-bold">{action.predictedOutcome}</span></p>
        <Button className="w-full">
          <Icon className="mr-2 h-4 w-4" />
          {meta.label}
        </Button>
      </CardFooter>
    </Card>
  );
}