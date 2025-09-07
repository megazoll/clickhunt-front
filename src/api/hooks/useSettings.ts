import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Site } from '@/api/types';

/**
 * Получает список всех сайтов, добавленных в аккаунт.
 */
export const useSites = () => {
  return useQuery({
    queryKey: ['sites', 'list'],
    queryFn: async (): Promise<Site[]> => {
      const { data } = await axios.get('/api/settings/sites');
      return data;
    },
  });
};

// Здесь можно добавить хуки для управления командой, биллингом и т.д.
// export const useTeamMembers = () => { ... };
// export const useBillingInfo = () => { ... };