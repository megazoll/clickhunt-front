import { useParams } from 'react-router-dom';
import { useCustomerProfile } from '@/api/hooks/useCustomers';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, ShoppingCart, MailOpen, Eye, ArchiveX, Calendar, DollarSign } from 'lucide-react';
import { getInitials, formatCurrency, formatDate } from '@/lib/utils';
import { PredictionCard } from '@/components/shared/PredictionCard';
import { NextBestActionCard } from '@/components/shared/NextBestActionCard';
import { CampaignExecutionsTab } from './CampaignExecutionsTab';
import type { LucideIcon } from 'lucide-react';

// Карта для динамического рендеринга иконок в ленте событий
const iconMap: { [key: string]: LucideIcon } = {
  ShoppingCart, MailOpen, Eye, ArchiveX
};

export function CustomerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { data: profile, isPending, isError } = useCustomerProfile(id);

  if (isPending) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !profile) {
    return <div className="text-center text-destructive">Не удалось загрузить профиль клиента.</div>;
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Левая колонка: Основная информация */}
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} />
              <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {profile.segments.map(seg => <Badge key={seg}>{seg}</Badge>)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ключевые метрики</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center"><DollarSign className="h-4 w-4 mr-2"/> LTV</span>
              <span className="font-medium">{formatCurrency(profile.ltv)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center"><Calendar className="h-4 w-4 mr-2"/> Первое посещение</span>
              <span className="font-medium">{formatDate(profile.firstSeen)}</span>
            </div>
          </CardContent>
        </Card>

        {/* НОВАЯ КАРТОЧКА С ПРЕДСКАЗАНИЯМИ */}
        <PredictionCard predictions={profile.predictions} />
      </div>

      {/* Правая колонка: Теперь с вкладками */}
      <div className="lg:col-span-2 space-y-6">
        <NextBestActionCard customerId={id || ''} />

        <Tabs defaultValue="timeline">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="timeline">Лента событий</TabsTrigger>
            <TabsTrigger value="campaigns">История кампаний</TabsTrigger>
          </TabsList>

          {/* ВКЛАДКА 1: Лента событий */}
          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle>Лента событий</CardTitle>
                <CardDescription>История всех взаимодействий клиента.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-6">
                  {profile.timeline.map((event, index) => {
                    const EventIcon = iconMap[event.icon];
                    return (
                      <li key={index} className="flex gap-4">
                        <div className="flex-shrink-0 bg-primary/10 rounded-full p-2 h-9 w-9 flex items-center justify-center">
                          {EventIcon && <EventIcon className="h-5 w-5 text-primary" />}
                        </div>
                        <div className="flex-grow">
                          <p className="font-medium">{event.title}</p>
                          <p className="text-sm text-muted-foreground">{event.time}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ВКЛАДКА 2: История кампаний */}
          <TabsContent value="campaigns">
            <Card>
                <CardHeader>
                    <CardTitle>История кампаний</CardTitle>
                    <CardDescription>Какие автоматические действия были выполнены для этого клиента.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CampaignExecutionsTab customerId={id!} />
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}