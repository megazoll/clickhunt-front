import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { Widget } from '@/api/types';

/**
 * Получает список всех виджетов.
 */
export const useWidgets = () => {
  return useQuery({
    queryKey: ['widgets', 'list'],
    queryFn: async (): Promise<Widget[]> => {
      const { data } = await axios.get('/api/personalization/widgets');
      return data;
    },
  });
};

/**
 * Получает детальную информацию о виджете по ID.
 */
export const useWidgetDetail = (widgetId: string | undefined) => {
  return useQuery({
    queryKey: ['widgets', 'detail', widgetId],
    queryFn: async (): Promise<Widget> => {
      if (!widgetId || widgetId === 'new') {
        throw new Error('Invalid widget ID');
      }
      const { data } = await axios.get(`/api/personalization/widgets/${widgetId}`);
      return data;
    },
    enabled: !!widgetId && widgetId !== 'new',
  });
};

/**
 * Мутация для сохранения виджета (создание или обновление).
 */
export const useSaveWidget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (widgetData: Partial<Widget>): Promise<Widget> => {
      const { id, ...data } = widgetData;
      if (id) {
        // Обновление существующего виджета
        const response = await axios.put(`/api/personalization/widgets/${id}`, data);
        return response.data;
      } else {
        // Создание нового виджета
        const response = await axios.post('/api/personalization/widgets', data);
        return response.data;
      }
    },
    onSuccess: (savedWidget) => {
      // Обновляем и список, и детальный кеш, чтобы избежать моргания
      queryClient.invalidateQueries({ queryKey: ['widgets', 'list'] });
      if (savedWidget && savedWidget.id) {
        queryClient.setQueryData(['widgets', 'detail', savedWidget.id], savedWidget);
      }
    },
  });
};