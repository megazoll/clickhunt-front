import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWidgetDetail, useSaveWidget } from '@/api/hooks/usePersonalization';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Check } from 'lucide-react';
import type { Widget } from '@/api/types';

// Компонент превью остается без изменений
const WidgetPreview = ({ content, appearance }: any) => {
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
  content: {
    title: 'Заголовок по умолчанию',
    text: 'Текст по умолчанию.',
    buttonText: 'Кнопка',
  },
  appearance: {
    backgroundColor: '#ffffff',
    textColor: '#111827',
    buttonColor: '#4f46e5',
  },
};

export function WidgetEditorPage() {
  const { widgetId } = useParams<{ widgetId: string }>();
  const navigate = useNavigate();
  const isNew = widgetId === 'new';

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

  const handleChange = (path: string, value: string) => {
    setWidget(prev => {
        const keys = path.split('.');
        if (keys.length === 1) return { ...prev, [keys[0]]: value };
        if (keys.length === 2) {
          const parentKey = keys[0] as keyof typeof prev;
          const childKey = keys[1];
          const parentValue = prev[parentKey];
          if (typeof parentValue === 'object' && parentValue !== null) {
            return { ...prev, [parentKey]: { ...parentValue, [childKey]: value } };
          }
        }
        return prev;
    });
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!widget.name.trim()) {
      alert('Пожалуйста, введите название виджета');
      return;
    }
    if (!widget.content?.title?.trim()) {
      alert('Пожалуйста, введите заголовок виджета');
      return;
    }
    if (!widget.content?.text?.trim()) {
      alert('Пожалуйста, введите текст виджета');
      return;
    }
    if (!widget.content?.buttonText?.trim()) {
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
            <CardHeader><CardTitle>Содержимое</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label>Заголовок</Label>
                    <Input value={widget.content?.title} onChange={e => handleChange('content.title', e.target.value)} />
                </div>
                <div>
                    <Label>Текст</Label>
                    <Input value={widget.content?.text} onChange={e => handleChange('content.text', e.target.value)} />
                </div>
                 <div>
                    <Label>Текст кнопки</Label>
                    <Input value={widget.content?.buttonText} onChange={e => handleChange('content.buttonText', e.target.value)} />
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader><CardTitle>Превью</CardTitle></CardHeader>
            <CardContent>
              <WidgetPreview content={widget.content} appearance={widget.appearance} />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}