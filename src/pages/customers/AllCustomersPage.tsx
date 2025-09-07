import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomers } from '@/api/hooks/useCustomers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Filter, Download, Search, Loader2 } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useDebounce } from '@/hooks/useDebounce'; // Предполагаем наличие кастомного хука

export function AllCustomersPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300); // Хук для отложенного поиска

  const { data, isPending, isError } = useCustomers({ page, limit: 15, search: debouncedSearch });
  
  const totalPages = data ? Math.ceil(data.total / 15) : 1;

  const renderContent = () => {
    if (isPending) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="h-24 text-center">
            <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" />
          </TableCell>
        </TableRow>
      );
    }

    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="h-24 text-center text-destructive">
            Ошибка при загрузке данных. Попробуйте снова.
          </TableCell>
        </TableRow>
      );
    }
    
    if (!data || data.data.length === 0) {
        return (
            <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                    Клиенты не найдены.
                </TableCell>
            </TableRow>
        );
    }

    return data.data.map((customer) => (
      <TableRow
        key={customer.id}
        onClick={() => navigate(`/customers/${customer.id}`)}
        className="cursor-pointer hover:bg-muted/50"
      >
        <TableCell className="font-medium">{customer.email}</TableCell>
        <TableCell>
          <div className="flex flex-wrap gap-1">
            {customer.segments.map((seg) => (
              <Badge key={seg} variant="secondary">
                {seg}
              </Badge>
            ))}
          </div>
        </TableCell>
        <TableCell>{formatCurrency(customer.ltv)}</TableCell>
        <TableCell>
          <Badge variant={customer.status === 'Активен' ? 'default' : 'destructive'}>
            {customer.status}
          </Badge>
        </TableCell>
        <TableCell>{formatDate(customer.lastActivity)}</TableCell>
      </TableRow>
    ));
  };

  return (
    <>
      {/* Панель управления, специфичная для этой страницы */}
      <div className="flex items-center justify-end mb-4 gap-2">
        <div className="relative mr-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Поиск по email..."
                className="pl-8 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
        <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Фильтры</Button>
        <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Экспорт</Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Сегменты</TableHead>
              <TableHead>LTV</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Последняя активность</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {renderContent()}
          </TableBody>
        </Table>
      </Card>

      {/* Пагинация */}
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page <= 1}>
          Назад
        </Button>
        <span className="text-sm text-muted-foreground">
          Страница {page} из {totalPages}
        </span>
        <Button variant="outline" size="sm" onClick={() => setPage(page + 1)} disabled={page >= totalPages}>
          Вперед
        </Button>
      </div>
    </>
  );
}