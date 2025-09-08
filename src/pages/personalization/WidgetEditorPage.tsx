import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useWidgetDetail, useSaveWidget } from '@/api/hooks/usePersonalization';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ContentBlockEditor } from '@/components/shared/ContentBlockEditor';
import { VisualBuilderPreview } from './previews/VisualBuilderPreview';
import { WheelOfFortunePreview } from './previews/WheelOfFortunePreview';
import type { WidgetVariant, ContentBlock, WheelOption } from '@/api/types';
import { Loader2, Check, Trash2, Plus } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import type { Widget, WidgetSettings, QuizOption, MultibuttonLink } from '@/api/types';

// Импортируем все наши превью
import { CallbackPreview } from './previews/CallbackPreview';
import { ChatPreview } from './previews/ChatPreview';
import { LeadGenPreview } from './previews/LeadGenPreview';
import { HerdEffectPreview } from './previews/HerdEffectPreview';
import { QuizPreview } from './previews/QuizPreview';
import { CustomerCatcherPreview } from './previews/CustomerCatcherPreview';
import { MultibuttonPreview } from './previews/MultibuttonPreview';
import { VideoPreview } from './previews/VideoPreview';
import { SimplePreview } from './previews/SimplePreview';

// --- Компонент для настроек конкретного типа виджета (ПОЛНОСТЬЮ ОБНОВЛЕННЫЙ) ---
const WidgetTypeSettings = ({ settings, onChange }: { settings: WidgetSettings, onChange: (newSettings: Partial<WidgetSettings>) => void }) => {
    switch (settings.type) {
        case 'callback':
            const cbSettings = settings as any;
            return (
                <div className="space-y-4">
                    <div><Label>Номер телефона для звонков</Label><Input value={cbSettings.phone} onChange={e => onChange({ phone: e.target.value })}/></div>
                    <div className="flex items-center space-x-2"><input type="checkbox" checked={cbSettings.workHoursEnabled} onChange={e => onChange({ workHoursEnabled: e.target.checked })}/><Label>Учитывать рабочее время</Label></div>
                    {cbSettings.workHoursEnabled && (
                        <div className="grid grid-cols-2 gap-2 p-3 border rounded-md">
                            <div><Label>Начало (e.g., 09:00)</Label><Input value={cbSettings.workHours.start} onChange={e => onChange({ workHours: { ...cbSettings.workHours, start: e.target.value } })}/></div>
                            <div><Label>Конец (e.g., 18:00)</Label><Input value={cbSettings.workHours.end} onChange={e => onChange({ workHours: { ...cbSettings.workHours, end: e.target.value } })}/></div>
                            <div className="col-span-2"><Label>Текст для нерабочего времени</Label><Textarea value={cbSettings.offHoursText} onChange={e => onChange({ offHoursText: e.target.value })}/></div>
                        </div>
                    )}
                </div>
            );

        case 'chat':
            const chatSettings = settings as any;
            return (
                <div className="space-y-4">
                    <div><Label>Приветственное сообщение</Label><Textarea value={chatSettings.welcomeMessage || ''} onChange={e => onChange({ welcomeMessage: e.target.value })}/></div>
                    <div>
                        <Label>Контекстные триггеры</Label>
                        <div className="space-y-2 mt-2">
                            {chatSettings.contextTriggers?.map((trigger: any, i: number) => (
                                <div key={trigger.id} className="p-2 border rounded">
                                    <Input value={trigger.pageUrl} onChange={e => {
                                        const newTriggers = [...chatSettings.contextTriggers];
                                        newTriggers[i].pageUrl = e.target.value;
                                        onChange({ contextTriggers: newTriggers });
                                    }} placeholder="URL страницы"/>
                                    <Textarea value={trigger.message} onChange={e => {
                                        const newTriggers = [...chatSettings.contextTriggers];
                                        newTriggers[i].message = e.target.value;
                                        onChange({ contextTriggers: newTriggers });
                                    }} placeholder="Сообщение"/>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );

        case 'lead_generator':
            const lgSettings = settings as any;
            return (
                <div className="space-y-4">
                    <Label>Режим отображения</Label>
                    <Tabs value={lgSettings.displayMode} onValueChange={v => onChange({ displayMode: v })}>
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="form">Форма с таймером</TabsTrigger>
                            <TabsTrigger value="wheel_of_fortune">Колесо фортуны</TabsTrigger>
                        </TabsList>
                    </Tabs>
                    {lgSettings.displayMode === 'form' && (
                        <div><Label>Время на таймере (минут)</Label><Input type="number" value={lgSettings.timer} onChange={e => onChange({ timer: parseInt(e.target.value, 10) })}/></div>
                    )}
                    {lgSettings.displayMode === 'wheel_of_fortune' && (
                        <div>
                            <Label>Варианты призов на колесе</Label>
                            <div className="space-y-2">
                                {lgSettings.wheelOptions.map((opt: any, i: number) => (
                                    <Input
                                        key={opt.id}
                                        value={opt.text}
                                        onChange={e => {
                                            const newOptions = [...lgSettings.wheelOptions];
                                            newOptions[i].text = e.target.value;
                                            onChange({ wheelOptions: newOptions });
                                        }}
                                    />
                                ))}
                                <Button variant="outline" size="sm" className="w-full"><Plus className="mr-2 h-4 w-4"/> Добавить вариант</Button>
                            </div>
                        </div>
                    )}
                </div>
            );

        case 'herd_effect':
            const heSettings = settings as any;
            return (
                <div className="space-y-4">
                    <Label>Источник данных</Label>
                    <Tabs value={heSettings.displayMode} onValueChange={v => onChange({ displayMode: v })}>
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="template">По шаблону</TabsTrigger>
                            <TabsTrigger value="real_purchases">Реальные покупки</TabsTrigger>
                        </TabsList>
                    </Tabs>
                    {heSettings.displayMode === 'template' && heSettings.displayMode && (
                        <div><Label>Шаблон текста</Label><Input value={heSettings.textTemplate} onChange={e => onChange({ textTemplate: e.target.value })} placeholder="{{name}} из {{city}} купил {{product}}"/></div>
                    )}
                    {heSettings.displayMode === 'real_purchases' && (
                        <p className="text-sm p-3 bg-slate-100 rounded-md">🤖 Виджет будет автоматически показывать последние покупки из потока ваших событий.</p>
                    )}
                </div>
            );

        case 'customer_catcher':
            return (
                <div className="space-y-4">
                    <div><Label>Имя менеджера</Label><Input value={(settings as any).managerName || ''} onChange={e => onChange({ managerName: e.target.value })}/></div>
                    <div><Label>URL фото менеджера</Label><Input value={(settings as any).managerPhotoUrl || ''} onChange={e => onChange({ managerPhotoUrl: e.target.value })}/></div>
                    <div><Label>Текст обращения</Label><Textarea value={(settings as any).text || ''} onChange={e => onChange({ text: e.target.value })}/></div>
                </div>
            );

        case 'multibutton':
            const handleLinkChange = (index: number, field: keyof MultibuttonLink, value: string) => {
                const newLinks = [...(settings as any).links];
                newLinks[index] = { ...newLinks[index], [field]: value };
                onChange({ links: newLinks });
            };
            const addLink = () => onChange({ links: [...(settings as any).links, {id: `l${Date.now()}`, type: 'link', value: '', text: 'Новая ссылка'}]});
            return (
                <div className="space-y-4">
                    <Label>Кнопки</Label>
                    <div className="space-y-2">
                        {(settings as any).links.map((link: MultibuttonLink, i: number) => (
                            <div key={link.id} className="flex gap-2">
                                <select value={link.type} onChange={e => handleLinkChange(i, 'type', e.target.value)} className="p-2 border rounded">
                                    <option value="link">Ссылка</option>
                                    <option value="phone">Телефон</option>
                                    <option value="email">Email</option>
                                </select>
                                <Input value={link.value} onChange={e => handleLinkChange(i, 'value', e.target.value)} placeholder="Значение"/>
                                <Input value={link.text} onChange={e => handleLinkChange(i, 'text', e.target.value)} placeholder="Текст"/>
                            </div>
                        ))}
                    </div>
                    <Button variant="outline" size="sm" onClick={addLink}><Plus className="mr-2 h-4 w-4"/> Добавить кнопку</Button>
                </div>
            );

        case 'quiz':
            const quizSettings = settings as any;
            const handleOptionChange = (index: number, text: string) => {
                const newOptions = [...quizSettings.options];
                newOptions[index].text = text;
                onChange({ options: newOptions });
            };
            const addOption = () => onChange({ options: [...quizSettings.options, {id: `opt_${Date.now()}`, text: 'Новый вариант'}]});
            return (
                <div className="space-y-4">
                    <div><Label>Вопрос</Label><Input value={quizSettings.question || ''} onChange={e => onChange({ question: e.target.value })}/></div>
                    <div><Label>Варианты ответов</Label>
                        <div className="space-y-2">{quizSettings.options.map((opt: QuizOption, i: number) => <Input key={opt.id} value={opt.text} onChange={e => handleOptionChange(i, e.target.value)}/>)}</div>
                        <Button variant="outline" size="sm" className="mt-2" onClick={addOption}><Plus className="mr-2 h-4 w-4"/> Добавить вариант</Button>
                    </div>
                    <div><Label>Бонус за прохождение</Label><Input value={quizSettings.bonus || ''} onChange={e => onChange({ bonus: e.target.value })}/></div>
                </div>
            );

        case 'video':
            return <div><Label>Ссылка на YouTube видео</Label><Input value={(settings as any).videoUrl || ''} onChange={e => onChange({ videoUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..."/></div>;

        case 'visual_builder':
            const vbSettings = settings as any;
            const [activeTab, setActiveTab] = useState(vbSettings.variants[0]?.id || '');
            useEffect(() => { setActiveTab(vbSettings.variants[0]?.id || '') }, [vbSettings.variants]);

            const handleBlockChange = (variantIndex: number, blockIndex: number, field: string, value: string) => {
                const newVariants = [...vbSettings.variants];
                const block = newVariants[variantIndex].blocks[blockIndex];
                (block as any)[field] = value;
                onChange({ variants: newVariants });
            };

            const addBlock = (variantIndex: number, type: ContentBlock['type']) => {
                const newVariants = [...vbSettings.variants];
                let newBlock: ContentBlock;
                switch(type) {
                    case 'header':
                        newBlock = { id: `b_${Date.now()}`, type, text: 'Новый заголовок' };
                        break;
                    case 'text':
                        newBlock = { id: `b_${Date.now()}`, type, text: 'Новый текст' };
                        break;
                    case 'image':
                        newBlock = { id: `b_${Date.now()}`, type, url: 'https://via.placeholder.com/400x200' };
                        break;
                    case 'video':
                        newBlock = { id: `b_${Date.now()}`, type, url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' };
                        break;
                    case 'button':
                        newBlock = { id: `b_${Date.now()}`, type, text: 'Кнопка' };
                        break;
                    case 'input':
                        newBlock = { id: `b_${Date.now()}`, type, placeholder: 'Введите текст', inputType: 'text' };
                        break;
                    default:
                        newBlock = { id: `b_${Date.now()}`, type: 'text', text: 'Новый блок' };
                }
                newVariants[variantIndex].blocks.push(newBlock);
                onChange({ variants: newVariants });
            };

            const handleDragEnd = (event: any) => {
                const { active, over } = event;
                if (active.id !== over.id) {
                    const activeVariantIndex = vbSettings.variants.findIndex((v: WidgetVariant) => v.id === activeTab);
                    if (activeVariantIndex !== -1) {
                        const activeVariant = vbSettings.variants[activeVariantIndex];
                        const oldIndex = activeVariant.blocks.findIndex((b: ContentBlock) => b.id === active.id);
                        const newIndex = activeVariant.blocks.findIndex((b: ContentBlock) => b.id === over.id);
                        const newVariants = [...vbSettings.variants];
                        newVariants[activeVariantIndex].blocks = arrayMove(activeVariant.blocks, oldIndex, newIndex);
                        onChange({ variants: newVariants });
                    }
                }
            };

            return (
                <div className="space-y-4">
                    <Label>Режим работы</Label>
                    <Tabs value={vbSettings.mode} onValueChange={(v) => onChange({ mode: v })}>
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="standard">Стандартный</TabsTrigger>
                            <TabsTrigger value="ab_test">A/B Тест</TabsTrigger>
                            <TabsTrigger value="ai_optimized">ИИ-Оптимизация</TabsTrigger>
                        </TabsList>
                    </Tabs>

                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList>
                            {vbSettings.variants.map((v: WidgetVariant) => <TabsTrigger key={v.id} value={v.id}>{v.name}</TabsTrigger>)}
                        </TabsList>
                        {vbSettings.variants.map((variant: WidgetVariant, vIndex: number) => (
                            <TabsContent key={variant.id} value={variant.id} className="space-y-3 pt-4">
                                <DndContext sensors={[]} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                                    <SortableContext items={variant.blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                                        <div className="space-y-3">
                                            {variant.blocks.map((block, bIndex) => (
                                                <ContentBlockEditor
                                                    key={block.id}
                                                    block={block}
                                                    onChange={(field, value) => handleBlockChange(vIndex, bIndex, field, value)}
                                                    onRemove={() => {
                                                        const newVariants = [...vbSettings.variants];
                                                        newVariants[vIndex].blocks.splice(bIndex, 1);
                                                        onChange({ variants: newVariants });
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </SortableContext>
                                </DndContext>
                                <div className="flex gap-2 pt-2">
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'header')}>+ Заголовок</Button>
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'text')}>+ Текст</Button>
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'image')}>+ Картинка</Button>
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'video')}>+ Видео</Button>
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'button')}>+ Кнопка</Button>
                                    <Button variant="outline" size="sm" onClick={() => addBlock(vIndex, 'input')}>+ Поле ввода</Button>
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            );

        case 'wheel_of_fortune':
            const wofSettings = settings as any;
            const handleWheelOptionChange = (index: number, text: string) => {
                const newOptions = [...wofSettings.options];
                newOptions[index].text = text;
                onChange({ options: newOptions });
            };
            const addWheelOption = () => onChange({ options: [...wofSettings.options, {id: `opt_${Date.now()}`, text: 'Новый приз'}]});
            const removeWheelOption = (index: number) => {
                if (wofSettings.options.length <= 2) return;
                onChange({ options: wofSettings.options.filter((_: any, i: number) => i !== index) });
            }

            return (
                <div className="space-y-4">
                    <div>
                        <Label>Варианты призов на колесе</Label>
                        <div className="space-y-2">
                            {wofSettings.options.map((opt: WheelOption, i: number) => (
                                <div key={opt.id} className="flex items-center gap-2">
                                    <Input value={opt.text} onChange={e => handleWheelOptionChange(i, e.target.value)}/>
                                    <Button variant="ghost" size="icon" onClick={() => removeWheelOption(i)}><Trash2 className="h-4 w-4"/></Button>
                                </div>
                            ))}
                        </div>
                        <Button variant="outline" size="sm" className="mt-2" onClick={addWheelOption}><Plus className="mr-2 h-4 w-4"/> Добавить вариант</Button>
                    </div>
                    <div>
                        <Label>Сообщение после выигрыша</Label>
                        <Textarea
                            value={wofSettings.winMessage || ''}
                            onChange={e => onChange({ winMessage: e.target.value })}
                            placeholder="Поздравляем! Ваш приз: {{prize}}"
                        />
                    </div>
                </div>
            );

        default:
            return <p className="text-sm text-muted-foreground">Для этого типа виджета нет уникальных настроек.</p>;
    }
};

// --- Компонент для рендеринга превью ---
const WidgetPreview = ({ widget }: { widget: Partial<Widget> }) => {
    if (!widget.settings) return null;
    switch (widget.settings.type) {
        case 'callback': return <CallbackPreview widget={widget} />;
        case 'chat': return <ChatPreview widget={widget} />;
        case 'lead_generator': return <LeadGenPreview widget={widget} />;
        case 'herd_effect': return <HerdEffectPreview widget={widget} />;
        case 'quiz': return <QuizPreview widget={widget} />;
        case 'customer_catcher': return <CustomerCatcherPreview widget={widget} />;
        case 'multibutton': return <MultibuttonPreview widget={widget} />;
        case 'video': return <VideoPreview widget={widget} />;
        case 'visual_builder': return <VisualBuilderPreview widget={widget} />;
        case 'wheel_of_fortune': return <WheelOfFortunePreview widget={widget} />;
        case 'simple': return <SimplePreview widget={widget} />;
        default: return <div className="p-4 bg-slate-200 rounded-lg h-full flex items-center justify-center">Превью для "{widget.settings.type}"</div>;
    }
}

// --- Дефолтное состояние для каждого типа виджета ---
const getInitialState = (type: string): Omit<Widget, 'id' | 'status' | 'shows' | 'conversion'> => {
    const baseState = {
        name: `Новый виджет (${type})`,
        content: { title: 'Заголовок', text: 'Текст', buttonText: 'Кнопка' },
        appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#4f46e5' },
        displayRules: { targetingMode: 'manual', targetSegmentId: null, triggerMode: 'manual', trigger: 'time_on_page', triggerValue: 10 } as any,
    };
    switch (type) {
        case 'callback':
            return {
                ...baseState,
                settings: {
                    type: 'callback',
                    phone: '+7 (800) 555-35-35',
                    workHoursEnabled: true,
                    workHours: { start: '09:00', end: '18:00' },
                    offHoursText: 'Мы получили вашу заявку и перезвоним вам завтра утром!'
                },
                content: { title: 'Мы вам перезвоним!', text: 'Оставьте номер, и наш менеджер перезвонит вам в течение 26 секунд!', buttonText: 'Жду звонка!' }
            };
        case 'chat':
            return {
                ...baseState,
                settings: {
                    type: 'chat',
                    welcomeMessage: 'Здравствуйте! Я менеджер Анна. Чем могу помочь?',
                    contextTriggers: [
                        { id: 'ct1', pageUrl: '/pricing', message: 'Интересуетесь тарифами? Я помогу выбрать оптимальный план!' },
                        { id: 'ct2', pageUrl: '/contact', message: 'Нужна помощь с контактами? Я отвечу на все вопросы!' }
                    ]
                }
            };
        case 'quiz':
            return {
                ...baseState,
                settings: { type: 'quiz', question: 'Куда вы хотите отправиться в отпуск?', options: [{id: '1', text: 'На море'}, {id: '2', text: 'В горы'}, {id: '3', text: 'Экскурсионный тур'}], bonus: 'Скидка 5000₽ на любой тур' }
            };
        case 'lead_generator':
            return {
                ...baseState,
                settings: {
                    type: 'lead_generator',
                    timer: 5,
                    displayMode: 'form',
                    wheelOptions: [
                        { id: 'wo_1', text: 'Скидка 10%' },
                        { id: 'wo_2', text: 'Бесплатная доставка' },
                        { id: 'wo_3', text: 'Попробуйте еще раз' },
                        { id: 'wo_4', text: 'Скидка 15%' },
                        { id: 'wo_5', text: 'Подарок к заказу' },
                        { id: 'wo_6', text: 'Попробуйте еще раз' },
                    ]
                },
                content: { title: 'Только для вас!', text: 'Получите эксклюзивное предложение, которое скоро закончится!', buttonText: 'Получить предложение' },
                appearance: { backgroundColor: '#fef3c7', textColor: '#92400e', buttonColor: '#dc2626' }
            };
        case 'herd_effect':
            return { ...baseState, settings: { type: 'herd_effect', displayMode: 'template', textTemplate: '{{name}} из {{city}} только что купил(а) товар' } };
        case 'customer_catcher':
            return {
                ...baseState,
                settings: { type: 'customer_catcher', managerName: 'Александра', managerPhotoUrl: 'https://i.pravatar.cc/150?u=alexandra', text: 'Вижу, вы интересуетесь нашими услугами. Могу я чем-то помочь?' }
            };
        case 'multibutton':
            return {
                ...baseState,
                settings: { type: 'multibutton', links: [{id: 'l1', type: 'phone', value: '+78005553535', text: 'Позвонить нам'}, {id: 'l2', type: 'email', value: 'info@company.com', text: 'Написать email'}, {id: 'l3', type: 'link', value: 'https://wa.me/78005553535', text: 'WhatsApp'}] }
            };
        case 'video':
            return { ...baseState, settings: { type: 'video', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' } };
        case 'visual_builder':
            return {
                ...baseState,
                settings: {
                    type: 'visual_builder',
                    mode: 'standard',
                    variants: [{
                        id: 'variant_a',
                        name: 'Вариант А',
                        blocks: [
                            { id: 'b1', type: 'header', text: 'Ваш заголовок' },
                            { id: 'b2', type: 'text', text: 'Ваш текст' },
                            { id: 'b3', type: 'button', text: 'Кнопка' }
                        ]
                    }]
                }
            };
        case 'wheel_of_fortune':
            return {
                ...baseState,
                settings: {
                    type: 'wheel_of_fortune',
                    options: [
                        {id: 'opt_1', text: 'Скидка 10%'}, {id: 'opt_2', text: 'Попробуй еще'},
                        {id: 'opt_3', text: 'Скидка 20%'}, {id: 'opt_4', text: 'Попробуй еще'},
                        {id: 'opt_5', text: 'Скидка 5%'}, {id: 'opt_6', text: 'Бесплатная доставка'},
                    ],
                    colors: ['#6366f1', '#e2e8f0', '#818cf8', '#e2e8f0', '#a5b4fc', '#e2e8f0'],
                    winMessage: 'Поздравляем! Ваш приз: {{prize}}. Мы отправили промокод на вашу почту!'
                },
                content: { title: 'Испытайте вашу удачу!', text: 'Введите email и крутите колесо, чтобы выиграть приз!', buttonText: 'Крутить колесо' }
            };
        default:
            return { ...baseState, settings: { type: 'simple' } };
    }
};

// --- Основной компонент редактора ---
export function WidgetEditorPage() {
    // ... хуки (useParams, useNavigate, etc.) ...
    const { widgetId } = useParams<{ widgetId: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const isNew = location.pathname.includes('/create');
    const query = new URLSearchParams(location.search);
    const widgetTypeFromUrl = query.get('type') || 'simple';
    const { data: initialData, isPending: isLoading } = useWidgetDetail(isNew ? undefined : widgetId);
    const { mutate: saveWidget, isPending: isSaving } = useSaveWidget();
    const [widget, setWidget] = useState(() => getInitialState(widgetTypeFromUrl));

    useEffect(() => {
        if (isNew) {
            setWidget(getInitialState(widgetTypeFromUrl));
        } else if (initialData) {
            setWidget(initialData);
        }
    }, [initialData, isNew, widgetTypeFromUrl]);

    const handleSettingsChange = (newSettings: Partial<WidgetSettings>) => {
        setWidget(prev => ({ ...prev, settings: { ...prev.settings, ...newSettings } as WidgetSettings }));
    };

    const handleContentChange = (newContent: Partial<Widget['content']>) => {
        setWidget(prev => ({ ...prev, content: { ...prev.content, ...newContent } }));
    };

    const handleSubmit = () => {
        const payload = isNew
            ? widget
            : { id: widgetId, ...widget };
        saveWidget(payload as Widget, {
            onSuccess: () => navigate('/personalization/widgets'),
        });
    };

    if (!isNew && isLoading) return <div>Загрузка...</div>;
    if (!widget || !widget.settings) return <div>Инициализация...</div>;

    return (
        <>
            <PageHeader title={isNew ? `Новый виджет: ${widget.settings.type}` : `Редактирование: ${widget.name}`}>
                <Button onClick={() => navigate('/personalization/widgets')} variant="outline">Отмена</Button>
                <Button onClick={handleSubmit} disabled={isSaving}>
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                    Сохранить
                </Button>
            </PageHeader>
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Общие настройки</CardTitle></CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div><Label>Название виджета</Label><Input value={widget.name} onChange={e => setWidget(prev => ({ ...prev, name: e.target.value }))} /></div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Настройки виджета</CardTitle></CardHeader>
                        <CardContent><WidgetTypeSettings settings={widget.settings} onChange={handleSettingsChange} /></CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Внешний вид</CardTitle></CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                <div><Label>Цвет фона</Label><Input type="color" value={widget.appearance.backgroundColor} onChange={e => setWidget(prev => ({ ...prev, appearance: { ...prev.appearance, backgroundColor: e.target.value } }))} /></div>
                                <div><Label>Цвет текста</Label><Input type="color" value={widget.appearance.textColor} onChange={e => setWidget(prev => ({ ...prev, appearance: { ...prev.appearance, textColor: e.target.value } }))} /></div>
                                <div><Label>Цвет кнопки</Label><Input type="color" value={widget.appearance.buttonColor} onChange={e => setWidget(prev => ({ ...prev, appearance: { ...prev.appearance, buttonColor: e.target.value } }))} /></div>
                            </div>
                        </CardContent>
                    </Card>
                    {/* Для некоторых виджетов общие поля контента могут не понадобиться, их можно скрыть */}
                    {['callback', 'lead_generator'].includes(widget.settings.type) && (
                        <Card>
                            <CardHeader><CardTitle>Содержимое</CardTitle></CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div><Label>Заголовок</Label><Input value={widget.content.title} onChange={e => handleContentChange({ title: e.target.value })} /></div>
                                    <div><Label>Текст</Label><Textarea value={widget.content.text} onChange={e => handleContentChange({ text: e.target.value })} /></div>
                                    <div><Label>Текст кнопки</Label><Input value={widget.content.buttonText} onChange={e => handleContentChange({ buttonText: e.target.value })} /></div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
                <div className="lg:col-span-1 sticky top-24">
                    <Card>
                        <CardHeader><CardTitle>Живое превью</CardTitle></CardHeader>
                        <CardContent className="flex items-center justify-center p-4 bg-slate-100 rounded-md min-h-[400px] overflow-hidden relative">
                            <WidgetPreview widget={widget} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}