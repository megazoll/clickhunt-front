import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { AppEvent, PaginatedResponse } from '@/api/types';

interface EventFilters {
  type?: string;
  siteId?: string;
  period?: string;
}

/**
 * Получает список событий с применением фильтров.
 */
export const useEvents = (filters: EventFilters) => {
  return useQuery({
    queryKey: ['events', 'list', filters],
    queryFn: async (): Promise<PaginatedResponse<AppEvent>> => {
      const { data } = await axios.get('/api/events', { params: filters });
      return data;
    },
  });
};