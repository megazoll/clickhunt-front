import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWidgetDetail, useSaveWidget } from '@/api/hooks/usePersonalization';
import { useSegments } from '@/api/hooks/useCustomers';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Check, Sparkles, Trash2, Plus } from 'lucide-react';
import type { Widget, WidgetContentOption } from '@/api/types';

const WidgetPreview = ({ content, appearance }: { content: WidgetContentOption; appearance: Widget['appearance'] }) => {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <h3 className="font-semibold mb-2" style={{ color: appearance?.textColor }}>
        {content?.title || 'Заголовок по умолчанию'}
      </h3>
      <p className="text-sm mb-3" style={{ color: appearance?.textColor }}>
        {content?.text || 'Текст по умолчанию.'}
      </p>
      <button
        className="px-4 py-2 rounded text-white text-sm"
        style={{ backgroundColor: appearance?.buttonColor || '#4f46e5' }}
      >
        {content?.buttonText || 'Кнопка'}
      </button>
    </div>
  );
};

const INITIAL_WIDGET_STATE: Omit<Widget, 'id' | 'status' | 'shows' | 'conversion'> = {
  name: '',
  type: 'Попап',
  content: [{ id: `opt_${Date.now()}`, title: 'Заголовок', text: 'Текст', buttonText: 'Кнопка' }],
  contentMode: 'standard',
  appearance: { backgroundColor: '#ffffff', textColor: '#000000', buttonColor: '#4f46e5' },
  displayRules: {
    targetingMode: 'manual',
    targetSegmentId: null,
    triggerMode: 'manual',
    trigger: 'time_on_page',
    triggerValue: 10,
  }
};

export function WidgetEditorPage() {
  const { widgetId } = useParams<{ widgetId: string }>();
  const navigate = useNavigate();
  const isNew = widgetId === 'new';

  const { data: segments } = useSegments();
  const { data: initialData, isPending: isLoading } = useWidgetDetail(widgetId);
  const { mutate: saveWidget, isPending: isSaving } = useSaveWidget();
  const [widget, setWidget] = useState(INITIAL_WIDGET_STATE);

  useEffect(() => {
    if (!isNew && initialData) {
      setWidget(initialData);
    } else if (isNew) {
      setWidget(INITIAL_WIDGET_STATE);
    }
  }, [initialData, isNew]);

  const setPathValue = (path: string, value: any) => {
    setWidget(prev => {
      const keys = path.split('.');
      let newState = { ...prev };
      let currentLevel: any = newState;

      for (let i = 0; i < keys.length - 1; i++) {
        currentLevel = currentLevel[keys[i]];
      }
      currentLevel[keys[keys.length - 1]] = value;
      return newState;
    });
  };

  const handleContentChange = (index: number, field: keyof WidgetContentOption, value: string) => {
    const newContent = [...widget.content];
    newContent[index] = { ...newContent[index], [field]: value };
    setWidget(prev => ({ ...prev, content: newContent }));
  };

  const addContentVariant = () => {
    const newVariant: WidgetContentOption = { id: `opt_${Date.now()}`, title: 'Новый заголовок', text: 'Новый текст', buttonText: 'Кнопка' };
    setWidget(prev => ({ ...prev, content: [...prev.content, newVariant] }));
  };

  const removeContentVariant = (index: number) => {
    if (widget.content.length <= 1) return; // Нельзя удалить последний вариант
    setWidget(prev => ({ ...prev, content: prev.content.filter((_, i) => i !== index) }));
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!widget.name.trim()) {
      alert('Пожалуйста, введите название виджета');
      return;
    }
    if (!widget.content[0]?.title?.trim()) {
      alert('Пожалуйста, введите заголовок виджета');
      return;
    }
    if (!widget.content[0]?.text?.trim()) {
      alert('Пожалуйста, введите текст виджета');
      return;
    }
    if (!widget.content[0]?.buttonText?.trim()) {
      alert('Пожалуйста, введите текст кнопки');
      return;
    }

    const payload = isNew ? widget : { id: widgetId, ...widget };
    saveWidget(payload as Widget, {
      onSuccess: () => navigate('/personalization/widgets'),
      onError: (error) => {
        console.error('Failed to save widget:', error);
        alert('Произошла ошибка при сохранении виджета');
      }
    });
  };

  if (!isNew && isLoading) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin"/></div>;
  }

  return (
    <>
      <PageHeader title={isNew ? 'Новый виджет' : 'Редактирование виджета'}>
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
              <Label htmlFor="widget-name">Внутреннее название виджета</Label>
              <Input
                id="widget-name"
                value={widget.name}
                onChange={e => setWidget(prev => ({ ...prev, name: e.target.value }))}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Правила показа</CardTitle>
              <CardDescription>Определите, кому и когда будет показан этот виджет.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Таргетинг */}
              <div>
                <Label className="mb-2 block">Кому показывать (Таргетинг)</Label>
                <Tabs value={widget.displayRules.targetingMode} onValueChange={(v) => setPathValue('displayRules.targetingMode', v)} className="w-full">
                  <TabsList><TabsTrigger value="manual">Ручной</TabsTrigger><TabsTrigger value="ai_optimized">ИИ-оптимизация <Sparkles className="ml-2 h-4 w-4"/></TabsTrigger></TabsList>
                </Tabs>
                {widget.displayRules.targetingMode === 'manual' ? (
                  <Select value={widget.displayRules.targetSegmentId ?? 'all'} onValueChange={(v) => setPathValue('displayRules.targetSegmentId', v === 'all' ? null : v)}>
                    <SelectTrigger className="mt-2"><SelectValue placeholder="Выберите сегмент" /></SelectTrigger>
                    <SelectContent><SelectItem value="all">Всем посетителям</SelectItem>{segments?.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm text-muted-foreground mt-2 p-3 bg-slate-50 rounded-md">🤖 ИИ будет автоматически показывать виджет посетителям с наибольшей вероятностью конверсии.</p>
                )}
              </div>
              {/* Триггер */}
              <div>
                 <Label className="mb-2 block">Когда показывать (Триггер)</Label>
                 <Tabs value={widget.displayRules.triggerMode} onValueChange={(v) => setPathValue('displayRules.triggerMode', v)} className="w-full">
                  <TabsList><TabsTrigger value="manual">Ручной</TabsTrigger><TabsTrigger value="ai_optimized">ИИ-оптимизация <Sparkles className="ml-2 h-4 w-4"/></TabsTrigger></TabsList>
                </Tabs>
                {widget.displayRules.triggerMode === 'manual' ? (
                  <div className="flex gap-2 mt-2">
                    <Select value={widget.displayRules.trigger} onValueChange={(v) => setPathValue('displayRules.trigger', v)}>
                       <SelectTrigger><SelectValue placeholder="Выберите триггер" /></SelectTrigger>
                       <SelectContent>
                         <SelectItem value="time_on_page">Через N секунд на странице</SelectItem>
                         <SelectItem value="scroll_depth">При прокрутке N% страницы</SelectItem>
                         <SelectItem value="exit_intent">При попытке ухода</SelectItem>
                       </SelectContent>
                    </Select>
                    {(widget.displayRules.trigger === 'time_on_page' || widget.displayRules.trigger === 'scroll_depth') && (
                      <Input
                        type="number"
                        className="w-24"
                        value={widget.displayRules.triggerValue}
                        onChange={e => setPathValue('displayRules.triggerValue', parseInt(e.target.value, 10))}
                        placeholder={widget.displayRules.trigger === 'time_on_page' ? 'сек' : '%'}
                      />
                    )}
                  </div>
                ) : (
                   <p className="text-sm text-muted-foreground mt-2 p-3 bg-slate-50 rounded-md">🤖 ИИ определит лучший момент для показа виджета на основе поведения пользователя.</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Содержимое</CardTitle>
              <div className="pt-2">
                <Tabs value={widget.contentMode} onValueChange={(v) => setPathValue('contentMode', v)} className="w-full">
                  <TabsList>
                    <TabsTrigger value="standard">Стандартный</TabsTrigger>
                    <TabsTrigger value="ai_personalized">ИИ-персонализация <Sparkles className="ml-2 h-4 w-4"/></TabsTrigger>
                    <TabsTrigger value="ab_test">A/B тест</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {widget.content.map((variant, index) => (
                <div key={variant.id} className="p-4 border rounded-lg relative">
                  <Label className="font-semibold">Вариант {index + 1}</Label>
                  <div className="space-y-2 mt-2">
                    <Input value={variant.title} onChange={e => handleContentChange(index, 'title', e.target.value)} placeholder="Заголовок"/>
                    <Input value={variant.text} onChange={e => handleContentChange(index, 'text', e.target.value)} placeholder="Текст"/>
                    <Input value={variant.buttonText} onChange={e => handleContentChange(index, 'buttonText', e.target.value)} placeholder="Текст кнопки"/>
                  </div>
                   {widget.content.length > 1 && (
                      <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeContentVariant(index)}><Trash2 className="h-4 w-4"/></Button>
                   )}
                </div>
              ))}
              {(widget.contentMode === 'ab_test' || widget.contentMode === 'ai_personalized') && (
                <Button variant="outline" onClick={addContentVariant} className="w-full"><Plus className="mr-2 h-4 w-4"/> Добавить вариант</Button>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader><CardTitle>Превью</CardTitle></CardHeader>
            <CardContent><WidgetPreview content={widget.content[0]} appearance={widget.appearance} /></CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}