import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MessageCircle, Gift, Users, Bot, Layers, CheckSquare, Video, Star, Gamepad2 } from 'lucide-react';

const widgetTypes = [
    { type: 'callback', title: 'Обратный звонок', desc: 'Получите в 3,8 раза больше звонков.', icon: Phone },
    { type: 'chat', title: 'Онлайн-чат', desc: 'Эффективное общение с клиентами.', icon: MessageCircle },
    { type: 'lead_generator', title: 'Генератор клиентов', desc: 'Всплывающее окно с акцией и таймером.', icon: Gift },
    { type: 'herd_effect', title: 'Стадный инстинкт', desc: 'Имитирует очередь из клиентов на сайте.', icon: Users },
    { type: 'customer_catcher', title: 'Захватчик клиентов', desc: 'Имитирует обращение менеджера.', icon: Bot },
    { type: 'multibutton', title: 'Мультикнопка', desc: 'Одна кнопка для всего, что нужно клиенту.', icon: Layers },
    { type: 'quiz', title: 'Квиз', desc: 'Получите контакты в обмен на бонус.', icon: CheckSquare },
    { type: 'video', title: 'Видеовиджет', desc: 'Увеличьте продажи и доверие.', icon: Video },
    { type: 'visual_builder', title: 'Визуальный конструктор', desc: 'Создайте свой уникальный виджет из блоков.', icon: Star },
    { type: 'wheel_of_fortune', title: 'Колесо Фортуны', desc: 'Вовлекайте пользователей через игру.', icon: Gamepad2 },
];

export function WidgetTypeSelectorPage() {
    const navigate = useNavigate();

    const handleSelect = (type: string) => {
        // ▼▼▼ ИСПРАВЛЕННАЯ НАВИГАЦИЯ ▼▼▼
        navigate(`/personalization/widgets/create?type=${type}`);
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Выберите тип виджета</h1>
                <p className="text-muted-foreground mt-2">Начните с проверенной механики, чтобы быстро получить результат.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {widgetTypes.map(wt => (
                    <Card
                        key={wt.type}
                        onClick={() => handleSelect(wt.type)}
                        className="cursor-pointer hover:border-primary hover:shadow-lg transition-all"
                    >
                        <CardHeader className="flex flex-row items-center gap-4">
                            <wt.icon className="h-8 w-8 text-primary"/>
                            <div>
                                <CardTitle>{wt.title}</CardTitle>
                                <CardDescription>{wt.desc}</CardDescription>
                            </div>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </div>
    );
}