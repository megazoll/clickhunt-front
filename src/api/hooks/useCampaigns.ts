import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { Scenario, Template } from '@/api/types';

/**
 * Получает список всех сценариев кампаний.
 */
export const useScenarios = () => {
  return useQuery({
    queryKey: ['scenarios', 'list'],
    queryFn: async (): Promise<Scenario[]> => {
      const { data } = await axios.get('/api/campaigns/scenarios');
      return data;
    },
  });
};

/**
 * Мутация для обновления статуса сценария (активен/пауза).
 * После успешного обновления автоматически инвалидирует и перезапрашивает список сценариев.
 */
export const useUpdateScenarioStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: 'active' | 'paused' }) => {
      const { data } = await axios.put(`/api/campaigns/scenarios/${id}`, { status });
      return data;
    },
    onSuccess: () => {
      // Когда мутация успешна, мы говорим React Query, что данные
      // по ключу ['scenarios', 'list'] устарели.
      // Это заставит любой компонент, использующий useScenarios, сделать повторный запрос.
      queryClient.invalidateQueries({ queryKey: ['scenarios', 'list'] });
    },
    // Здесь также можно добавить onError для обработки ошибок
  });
};

/**
 * Получает список всех шаблонов.
 */
export const useTemplates = () => {
  return useQuery({
    queryKey: ['templates', 'list'],
    queryFn: async (): Promise<Template[]> => {
      const { data } = await axios.get('/api/campaigns/templates');
      return data;
    },
  });
};

/**
 * Получает детальную информацию по одному шаблону.
 */
export const useTemplateDetail = (templateId: string | undefined) => {
  return useQuery({
    queryKey: ['templates', 'detail', templateId],
    queryFn: async (): Promise<Template> => {
      if (!templateId || templateId === 'new') throw new Error("Invalid template ID");
      const { data } = await axios.get(`/api/campaigns/templates/${templateId}`);
      return data;
    },
    enabled: !!templateId && templateId !== 'new',
  });
};

/**
 * Мутация для создания или обновления шаблона.
 */
export const useSaveTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (templateData: Partial<Template>): Promise<Template> => {
      const { id, ...data } = templateData;
      const response = id
        ? await axios.put(`/api/campaigns/templates/${id}`, data)
        : await axios.post(`/api/campaigns/templates`, data);
      return response.data;
    },
    onSuccess: (savedTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['templates', 'list'] });
      if (savedTemplate && savedTemplate.id) {
        queryClient.setQueryData(['templates', 'detail', savedTemplate.id], savedTemplate);
      }
    },
  });
};