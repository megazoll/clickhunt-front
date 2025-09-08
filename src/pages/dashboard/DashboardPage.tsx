import {
  useDashboardKpis,
  useDashboardFunnel,
  useTopCampaigns,
  useSegmentActivity,
  useAiInsights,
  useAnomalies
} from '@/api/hooks/useDashboard';
import { PageHeader } from '@/components/shared/PageHeader';
import { KpiCard } from '@/components/shared/KpiCard';
import { AiInsightCard } from '@/components/shared/AiInsightCard';
import { AnomalyAlert } from '@/components/shared/AnomalyAlert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { Loader2, Sparkles } from 'lucide-react';

export function DashboardPage() {
  // Параллельно запрашиваем все необходимые данные для дашборда
  const { data: kpis, isPending: kpisLoading } = useDashboardKpis();
  const { data: funnelData, isPending: funnelLoading } = useDashboardFunnel();
  const { data: topCampaigns, isPending: campaignsLoading } = useTopCampaigns();
  const { data: segmentActivity, isPending: segmentsLoading } = useSegmentActivity();

  // Новые хуки для ИИ-функций
  const { data: insights, isPending: insightsLoading } = useAiInsights();
  const { data: anomalies, isPending: anomaliesLoading } = useAnomalies();

  // Общий флаг загрузки для всей страницы
  const isLoading = kpisLoading || funnelLoading || campaignsLoading || segmentsLoading || insightsLoading;

  // Компонент-скелет для карточек KPI на время загрузки
  const KpiCardSkeleton = () => (
    <Card className="h-[126px]">
      <CardHeader>
        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
      </CardHeader>
      <CardContent>
        <div className="h-8 bg-gray-200 rounded w-1/2 mb-2 animate-pulse"></div>
        <div className="h-3 bg-gray-200 rounded w-1/4 animate-pulse"></div>
      </CardContent>
    </Card>
  );

  return (
    <>
      <PageHeader title="Дашборд">
        <Select defaultValue="30d">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Период" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Сегодня</SelectItem>
            <SelectItem value="7d">Последние 7 дней</SelectItem>
            <SelectItem value="30d">Последние 30 дней</SelectItem>
            <SelectItem value="custom">Произвольный</SelectItem>
          </SelectContent>
        </Select>
      </PageHeader>

      <div className="space-y-6">
        {/* Секция с аномалиями */}
        {!anomaliesLoading && anomalies && anomalies.length > 0 && (
          <div className="space-y-2">
            {anomalies.map(anomaly => <AnomalyAlert key={anomaly.id} anomaly={anomaly} />)}
          </div>
        )}

        {/* Секция с KPI карточками */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            <>
              <KpiCardSkeleton />
              <KpiCardSkeleton />
              <KpiCardSkeleton />
              <KpiCardSkeleton />
            </>
          ) : (
            kpis?.map(kpi => <KpiCard key={kpi.id} {...kpi} />)
          )}
        </div>

        {/* Секция с графиком и ИИ-инсайтами */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Основной график воронки */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Воронка привлечения и удержания</CardTitle>
              <CardDescription>Динамика ключевых метрик за выбранный период.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] pr-8">
              {isLoading ? (
                <div className="flex justify-center items-center h-full">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={funnelData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "0.5rem",
                        border: "1px solid hsl(var(--border))",
                      }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="newContacts" name="Новые контакты" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="activatedUsers" name="Активированные" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6}/>
                    <Area type="monotone" dataKey="conversions" name="Конверсии" stackId="1" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6}/>
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Блок с инсайтами */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary"/>
                <h3 className="text-xl font-semibold">Инсайты от ИИ</h3>
            </div>
            {isLoading ? (
              <div className="flex justify-center items-center h-[350px]"><Loader2 className="h-8 w-8 animate-spin"/></div>
            ) : (
              insights?.map(insight => <AiInsightCard key={insight.id} insight={insight} />)
            )}
          </div>
        </div>

        {/* Секция с нижними блоками */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Таблица самых эффективных кампаний */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Самые эффективные кампании</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Название</TableHead>
                    <TableHead className="text-right">Конверсия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow><TableCell colSpan={2} className="h-24 text-center">Загрузка...</TableCell></TableRow>
                  ) : (
                    topCampaigns?.map(campaign => (
                      <TableRow key={campaign.id}>
                        <TableCell className="font-medium">{campaign.name}</TableCell>
                        <TableCell className="text-right">{campaign.conversion}%</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Диаграмма активности сегментов */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Активность сегментов</CardTitle>
            </CardHeader>
            <CardContent className="h-[250px]">
              {isLoading ? (
                <div className="flex justify-center items-center h-full">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={segmentActivity} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" width={100} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}}/>
                    <Bar dataKey="value" name="Пользователи" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}