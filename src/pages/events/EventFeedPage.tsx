import { useState } from 'react';
import { useEvents } from '@/api/hooks/useEvents';
import { useSites } from '@/api/hooks/useSettings';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';
import { Loader2, Monitor, MousePointerClick, ShoppingCart, Zap } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const eventIcons = {
  page_view: MousePointerClick,
  purchase: ShoppingCart,
  add_to_cart: Zap,
  custom_event: Monitor,
};

export function EventFeedPage() {
  const [filters, setFilters] = useState({ type: '', siteId: '' });
  const { data: eventsResponse, isPending } = useEvents(filters);
  const { data: sites } = useSites();

  const handleFilterChange = (key: 'type' | 'siteId', value: string) => {
    setFilters(prev => ({ ...prev, [key]: value === 'all' ? '' : value }));
  };

  return (
    <>
      <PageHeader title="Лента событий" description="Просмотр всех событий в системе в реальном времени." />

      {/* Панель фильтров */}
      <div className="flex flex-wrap items-center gap-4 mb-6 p-4 border rounded-lg bg-card">
        <DatePicker date={undefined} setDate={() => {}} />
        <Select onValueChange={(value) => handleFilterChange('type', value)}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Тип события" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все типы</SelectItem>
            <SelectItem value="page_view">Посещение страницы</SelectItem>
            <SelectItem value="purchase">Покупка</SelectItem>
            <SelectItem value="add_to_cart">Добавление в корзину</SelectItem>
            <SelectItem value="custom_event">Кастомное событие</SelectItem>
          </SelectContent>
        </Select>
        <Select onValueChange={(value) => handleFilterChange('siteId', value)}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Сайт" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все сайты</SelectItem>
            {sites?.map(site => <SelectItem key={site.id} value={site.id}>{site.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Событие</TableHead>
                <TableHead>Клиент</TableHead>
                <TableHead>Время</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                <TableRow><TableCell colSpan={3} className="h-48 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></TableCell></TableRow>
              ) : (
                eventsResponse?.data.map(event => {
                  const Icon = eventIcons[event.type];
                  return (
                    <TableRow key={event.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{event.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{event.customerEmail}</TableCell>
                      <TableCell>
                        {format(new Date(event.timestamp), "d MMMM yyyy, HH:mm", { locale: ru })}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}