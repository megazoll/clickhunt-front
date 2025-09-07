import { useNavigate } from 'react-router-dom';
import { useScenarios, useUpdateScenarioStatus } from '@/api/hooks/useCampaigns';
import { EmptyState } from '@/components/shared/EmptyState';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Rocket, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils'; // Пример использования утилиты

export function ScenariosPage() {
  const navigate = useNavigate();
  const { data: scenarios, isLoading } = useScenarios();
  const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateScenarioStatus();

  const handleStatusChange = (scenarioId: string, currentStatus: 'active' | 'paused' | 'draft') => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    updateStatus({ id: scenarioId, status: newStatus });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-80">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    if (!scenarios || scenarios.length === 0) {
      return (
        <EmptyState
          icon={Rocket}
          title="У вас пока нет сценариев"
          description="Создайте свой первый автоматический сценарий для взаимодействия с клиентами."
          actionText="Создать сценарий"
          onAction={() => navigate('/campaigns/builder/new')}
        />
      );
    }

    return (
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">Название</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Триггер</TableHead>
              <TableHead>Отправлено</TableHead>
              <TableHead>Конверсия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scenarios.map((s) => (
              <TableRow key={s.id} className="group">
                <TableCell>
                  <a
                    onClick={() => navigate(`/campaigns/builder/${s.id}`)}
                    className="font-medium text-primary cursor-pointer hover:underline"
                  >
                    {s.name}
                  </a>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={s.status === 'active'}
                      onCheckedChange={() => handleStatusChange(s.id, s.status)}
                      disabled={s.status === 'draft' || isUpdatingStatus}
                    />
                    <Badge
                      variant={
                        s.status === 'active'
                          ? 'default'
                          : s.status === 'paused'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {s.status === 'active' ? 'Активен' : s.status === 'paused' ? 'Пауза' : 'Черновик'}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>{s.trigger}</TableCell>
                <TableCell>{s.sent.toLocaleString()}</TableCell>
                <TableCell>{s.conversion}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    );
  };

  return (
    <>
      {renderContent()}
    </>
  );
}