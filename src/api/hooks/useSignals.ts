import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { SmartSignal } from '@/api/types';

/**
 * Получает список "Умных Сигналов", обнаруженных ИИ.
 */
export const useSignals = () => {
  return useQuery({
    queryKey: ['signals', 'list'],
    queryFn: async (): Promise<SmartSignal[]> => {
      const { data } = await axios.get('/api/signals');
      return data;
    },
    // Сигналы - это динамические данные, можно настроить автообновление
    refetchInterval: 30000, // каждые 30 секунд
  });
};