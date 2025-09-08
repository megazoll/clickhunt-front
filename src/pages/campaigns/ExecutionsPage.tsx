import { useState } from 'react';
import { useGlobalCampaignExecutions, useScenarios } from '@/api/hooks/useCampaigns';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// Переиспользуем тот же объект метаданных для статусов
const statusMeta = {
  sent: { label: "Отправлено", color: "bg-gray-200 text-gray-800" },
  delivered: { label: "Доставлено", color: "bg-blue-200 text-blue-800" },
  opened: { label: "Открыто", color: "bg-green-200 text-green-800" },
  clicked: { label: "Клик", color: "bg-yellow-200 text-yellow-800" },
  completed: { label: "Выполнено", color: "bg-green-200 text-green-800" },
  failed: { label: "Ошибка", color: "bg-red-200 text-red-800" },
};

export function ExecutionsPage() {
  const [filters, setFilters] = useState({});
  const { data: executionsResponse, isPending } = useGlobalCampaignExecutions(filters);
  const { data: scenarios } = useScenarios();

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value === 'all' ? undefined : value }));
  };

  const resetFilters = () => setFilters({});

  return (
    <div className="space-y-6">
      {/* Панель фильтров */}
      <div className="flex flex-wrap items-center gap-4">
        <Select onValueChange={(value) => handleFilterChange('scenarioId', value)}>
          <SelectTrigger className="w-[250px]"><SelectValue placeholder="Фильтр по сценарию" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все сценарии</SelectItem>
            {scenarios?.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select onValueChange={(value) => handleFilterChange('status', value)}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Фильтр по статусу" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            {Object.entries(statusMeta).map(([key, meta]) => <SelectItem key={key} value={key}>{meta.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={resetFilters}>Сбросить</Button>
      </div>

      {/* Таблица с результатами */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Действие</TableHead>
              <TableHead>Клиент</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Время</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              <TableRow><TableCell colSpan={4} className="h-48 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></TableCell></TableRow>
            ) : (
              executionsResponse?.data.map(exec => {
                const status = statusMeta[exec.status as keyof typeof statusMeta] || statusMeta.sent;
                return (
                  <TableRow key={exec.id}>
                    <TableCell>
                      <p className="font-medium">{exec.nodeLabel}</p>
                      <p className="text-sm text-muted-foreground">в сценарии "{exec.scenarioName}"</p>
                    </TableCell>
                    <TableCell>{exec.customerEmail}</TableCell>
                    <TableCell><Badge className={cn("border-transparent", status.color)}>{status.label}</Badge></TableCell>
                    <TableCell>{format(new Date(exec.timestamp), "d MMM, HH:mm:ss", { locale: ru })}</TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}