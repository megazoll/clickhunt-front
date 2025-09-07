import { useQuery } from '@tanstack/react-query';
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

// Здесь можно добавить хуки для получения рекомендательных блоков
// export const useRecommendations = () => { ... };