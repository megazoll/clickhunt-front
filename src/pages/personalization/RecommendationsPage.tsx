import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, ShoppingBasket, BrainCircuit, BarChart2 } from "lucide-react";

// Мокированные данные для блоков рекомендаций
const recommendationBlocks = [
  {
    id: 1,
    title: "С этим товаром покупают",
    type: "ИИ",
    placement: "Карточка товара",
    ctr: 12.5,
    revenue: 45800
  },
  {
    id: 2,
    title: "Популярные товары",
    type: "Общие",
    placement: "Главная страница",
    ctr: 8.2,
    revenue: 120500
  },
  {
    id: 3,
    title: "Персональные рекомендации",
    type: "ИИ",
    placement: "Личный кабинет",
    ctr: 18.9,
    revenue: 98200
  },
  {
    id: 4,
    title: "Недавно просмотренные",
    type: "Общие",
    placement: "Все страницы (футер)",
    ctr: 5.1,
    revenue: 32100
  },
];

export function RecommendationsPage() {

  const handleCreateBlock = () => {
    alert('Переход к созданию нового блока рекомендаций');
  };

  return (
    <>
      <PageHeader title="Товарные рекомендации" description="Управляйте блоками рекомендаций на вашем сайте.">
        <Button onClick={handleCreateBlock}>+ Создать блок</Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendationBlocks.map((block) => (
          <Card key={block.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{block.title}</CardTitle>
                {block.type === 'ИИ' ? (
                  <Badge variant="default" className="flex items-center gap-1.5">
                    <BrainCircuit className="h-3 w-3" />
                    ИИ
                  </Badge>
                ) : (
                  <Badge variant="secondary">Общие</Badge>
                )}
              </div>
              <CardDescription>Место размещения: {block.placement}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                <span className="text-sm text-muted-foreground flex items-center"><BarChart2 className="h-4 w-4 mr-2"/> CTR</span>
                <span className="font-semibold">{block.ctr}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                <span className="text-sm text-muted-foreground flex items-center"><ShoppingBasket className="h-4 w-4 mr-2"/> Доход</span>
                <span className="font-semibold">{(block.revenue).toLocaleString()} ₽</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Настроить
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}