import { useNavigate } from 'react-router-dom';
import { useWidgets } from '@/api/hooks/usePersonalization'; // Предполагаем, что этот хук создан
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Sparkles, Loader2 } from 'lucide-react';

export function WidgetsPage() {
  const navigate = useNavigate();
  const { data: widgets, isPending } = useWidgets();
  
  const handleCreateWidget = () => {
    // В реальном приложении здесь был бы переход в конструктор виджетов
    alert('Переход в конструктор виджетов');
  };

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
          actionText="Создать виджет"
          onAction={handleCreateWidget}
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
              <TableRow key={widget.id} className="group">
                <TableCell>
                  <a
                    onClick={() => alert(`Переход к редактированию виджета ${widget.id}`)}
                    className="font-medium text-primary cursor-pointer hover:underline"
                  >
                    {widget.name}
                  </a>
                </TableCell>
                <TableCell>
                    <Badge variant="outline">{widget.type}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={widget.status === 'active'}
                      // onCheckedChange={() => handleStatusChange(widget.id, widget.status)}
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

  return (
    <>
      <PageHeader title="Виджеты" description="Управляйте попапами, баннерами и другими виджетами.">
        <Button onClick={handleCreateWidget}>
          + Создать виджет
        </Button>
      </PageHeader>
      {renderContent()}
    </>
  );
}