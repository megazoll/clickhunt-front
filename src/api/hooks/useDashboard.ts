import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type {
  AiInsight,
  Anomaly,
  KpiCardData,
  FunnelDataPoint,
  TopCampaign,
  SegmentActivity
} from '@/api/types';

/**
 * Получает данные для KPI-карточек на дашборде.
 */
export const useDashboardKpis = () => {
  return useQuery({
    queryKey: ['dashboard', 'kpis'],
    queryFn: async (): Promise<KpiCardData[]> => {
      const { data } = await axios.get('/api/dashboard/kpi');
      return data;
    },
  });
};

/**
 * Получает данные для графика "Воронка привлечения".
 */
export const useDashboardFunnel = () => {
  return useQuery({
    queryKey: ['dashboard', 'funnel'],
    queryFn: async (): Promise<FunnelDataPoint[]> => {
      const { data } = await axios.get('/api/dashboard/funnel');
      return data;
    },
  });
};

/**
 * Получает данные для таблицы "Самые эффективные кампании".
 */
export const useTopCampaigns = () => {
    return useQuery({
      queryKey: ['dashboard', 'topCampaigns'],
      queryFn: async (): Promise<TopCampaign[]> => {
        const { data } = await axios.get('/api/dashboard/top-campaigns');
        return data;
      },
    });
  };

/**
 * Получает данные для диаграммы "Активность сегментов".
 */
export const useSegmentActivity = () => {
    return useQuery({
      queryKey: ['dashboard', 'segmentActivity'],
      queryFn: async (): Promise<SegmentActivity[]> => {
        const { data } = await axios.get('/api/dashboard/segment-activity');
        return data;
      },
    });
};

/**
 * Получает инсайты, сгенерированные ИИ.
 */
export const useAiInsights = () => {
  return useQuery({
    queryKey: ['dashboard', 'aiInsights'],
    queryFn: async (): Promise<AiInsight[]> => {
      const { data } = await axios.get('/api/dashboard/ai-insights');
      return data;
    },
  });
};

/**
 * Получает список обнаруженных аномалий.
 */
export const useAnomalies = () => {
  return useQuery({
    queryKey: ['dashboard', 'anomalies'],
    queryFn: async (): Promise<Anomaly[]> => {
      const { data } = await axios.get('/api/dashboard/anomalies');
      return data;
    },
  });
};