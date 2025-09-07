import { useNavigate } from 'react-router-dom';
import { useWidgets } from '@/api/hooks/usePersonalization';
import { EmptyState } from '@/components/shared/EmptyState';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Sparkles, Loader2 } from 'lucide-react';

export function WidgetsPage() {
  const navigate = useNavigate();
  const { data: widgets, isPending } = useWidgets();

  const renderContent = () => {
    if (isPending) {
      return (
        <div className="flex justify-center items-center h-80">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    if (!widgets || widgets.length === 0) {
      return (
        <EmptyState
          icon={Sparkles}
          title="Нет созданных виджетов"
          description="Создайте виджет (например, попап или баннер), чтобы взаимодействовать с посетителями вашего сайта в реальном времени."
        />
      );
    }

    return (
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">Название</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Показы</TableHead>
              <TableHead>Конверсия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {widgets.map((widget) => (
              <TableRow
                key={widget.id}
                onClick={() => navigate(`/personalization/widgets/${widget.id}`)}
                className="cursor-pointer group"
              >
                <TableCell>
                  <span className="font-medium text-primary group-hover:underline">{widget.name}</span>
                </TableCell>
                <TableCell>
                    <Badge variant="outline">{widget.type}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={widget.status === 'active'}
                      onClick={(e) => e.stopPropagation()} // <-- Предотвращаем переход на страницу по клику на свитч
                    />
                    <span>{widget.status === 'active' ? 'Активен' : 'Неактивен'}</span>
                  </div>
                </TableCell>
                <TableCell>{widget.shows.toLocaleString()}</TableCell>
                <TableCell>{widget.conversion}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    );
  };

  return <>{renderContent()}</>;
}