import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Customer, CustomerProfile, PaginatedResponse, Segment, NextBestAction, CampaignExecution } from '@/api/types';

interface GetCustomersParams {
  page?: number;
  limit?: number;
  search?: string;
}

/**
 * Получает пагинированный список всех клиентов.
 */
export const useCustomers = (params: GetCustomersParams = { page: 1, limit: 15 }) => {
  return useQuery({
    queryKey: ['customers', 'list', params],
    queryFn: async (): Promise<PaginatedResponse<Customer>> => {
      const { data } = await axios.get('/api/customers', { params });
      return data;
    },
  });
};

/**
 * Получает детальный профиль одного клиента по его ID.
 * Запрос не будет выполнен, если ID не предоставлен.
 */
export const useCustomerProfile = (id: string | undefined) => {
  return useQuery({
    queryKey: ['customers', 'detail', id],
    queryFn: async (): Promise<CustomerProfile> => {
      if (!id) throw new Error("Customer ID is required");
      const { data } = await axios.get(`/api/customers/${id}`);
      return data;
    },
    // Важная опция: запрос не будет запущен, пока `id` не станет доступен (truthy)
    enabled: !!id,
  });
};

/**
 * Получает список всех сегментов клиентов.
 */
export const useSegments = () => {
    return useQuery({
        queryKey: ['segments', 'list'],
        queryFn: async (): Promise<Segment[]> => {
            const { data } = await axios.get('/api/segments');
            return data;
        }
    });
};

/**
 * Получает "Следующее лучшее действие" для конкретного клиента.
 */
export const useNextBestAction = (customerId: string | undefined) => {
  return useQuery({
    queryKey: ['customers', 'nba', customerId],
    queryFn: async (): Promise<NextBestAction> => {
      if (!customerId) throw new Error("Customer ID is required");
      const { data } = await axios.get(`/api/customers/${customerId}/next-best-action`);
      return data;
    },
    enabled: !!customerId,
  });
};

/**
 * Получает историю выполнений кампаний для конкретного клиента.
 */
export const useCampaignExecutions = (customerId: string | undefined) => {
  return useQuery({
    queryKey: ['customers', 'executions', customerId],
    queryFn: async (): Promise<CampaignExecution[]> => {
      if (!customerId) throw new Error("Customer ID is required");
      const { data } = await axios.get(`/api/customers/${customerId}/campaign-executions`);
      return data;
    },
    enabled: !!customerId,
  });
};