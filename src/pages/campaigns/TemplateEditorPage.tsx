import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTemplateDetail, useSaveTemplate } from '@/api/hooks/useCampaigns';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AiAssistant } from '@/components/shared/AiAssistant';
import { SubjectGrader } from '@/components/shared/SubjectGrader';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Check } from 'lucide-react';
import type { Template } from '@/api/types';

// Компонент для "живого" превью
const TemplatePreview = ({ channel, subject, body }: Partial<Template>) => {
  if (channel === 'Email') {
    return (
      <div className="border rounded-lg h-full p-4">
        <div className="text-sm text-muted-foreground mb-2">Тема: <span className="font-medium text-foreground">{subject}</span></div>
        <iframe
          srcDoc={body}
          title="Email Preview"
          className="w-full h-96 border-none rounded"
          sandbox="allow-scripts" // Будьте осторожны с этим в продакшене
        />
      </div>
    );
  }
  // Добавьте превью для Push и SMS по аналогии
  return <div className="border rounded-lg h-full p-4 flex items-center justify-center text-muted-foreground">Превью для {channel}</div>;
};

export function TemplateEditorPage() {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const isNew = templateId === 'new';

  const { data: initialData, isPending: isLoading } = useTemplateDetail(templateId);
  const { mutate: saveTemplate, isPending: isSaving } = useSaveTemplate();

  const [template, setTemplate] = useState<Omit<Template, 'id'>>({
    name: '',
    channel: 'Email',
    subject: '',
    body: ''
  });

  useEffect(() => {
    if (!isNew && initialData) {
      setTemplate(initialData);
    }
  }, [initialData, isNew]);

  const handleSave = () => {
    // Validate required fields
    if (!template.name.trim()) {
      alert('Пожалуйста, введите название шаблона');
      return;
    }
    if (!template.body.trim()) {
      alert('Пожалуйста, введите содержимое шаблона');
      return;
    }
    if (template.channel === 'Email' && !template.subject?.trim()) {
      alert('Пожалуйста, введите тему письма для Email');
      return;
    }

    // Prepare payload with proper subject handling
    const payloadData = {
      ...template,
      subject: template.channel === 'Email' ? template.subject : undefined
    };

    const payload = isNew ? payloadData : { id: templateId, ...payloadData };

    saveTemplate(payload as Template, {
      onSuccess: () => navigate('/campaigns/templates'),
      onError: (error) => {
        console.error('Failed to save template:', error);
        alert('Произошла ошибка при сохранении шаблона');
      }
    });
  };

  const setField = (field: keyof typeof template, value: string) => {
    setTemplate(prev => ({ ...prev, [field]: value }));
  };

  // Handler for AI generation
  const handleAiGeneration = (goal: string) => {
    // For now, just update the body with the goal
    // In a real implementation, this would call an AI service
    setTemplate(prev => ({
      ...prev,
      body: goal,
    }));
  };

  if (!isNew && isLoading) return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin"/></div>;

  return (
    <>
      <PageHeader title={isNew ? 'Новый шаблон' : 'Редактирование шаблона'}>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
          Сохранить
        </Button>
      </PageHeader>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Левая панель: Настройки */}
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Настройки шаблона</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Канал</Label>
                <Tabs value={template.channel} onValueChange={(v) => setField('channel', v as 'Email' | 'Push' | 'SMS')} className="w-full mt-1">
                  <TabsList>
                    <TabsTrigger value="Email">Email</TabsTrigger>
                    <TabsTrigger value="Push">Push</TabsTrigger>
                    <TabsTrigger value="SMS">SMS</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div>
                <Label>Внутреннее название</Label>
                <Input value={template.name} onChange={e => setField('name', e.target.value)} />
              </div>
              {template.channel === 'Email' && (
                <div>
                  <Label>Тема письма</Label>
                  <Input value={template.subject} onChange={e => setField('subject', e.target.value)} />
                </div>
              )}
            </CardContent>
          </Card>

          {/* ▼▼▼ НОВЫЙ БЛОК: АНАЛИЗАТОР ТЕМЫ (появляется только для Email) ▼▼▼ */}
          {template.channel === 'Email' && (
            <SubjectGrader subject={template.subject || ''} />
          )}

          {/* AI Assistant */}
          <AiAssistant channel={template.channel || 'Email'} onGenerate={handleAiGeneration} />

          <Card>
            <CardHeader><CardTitle>Содержимое</CardTitle></CardHeader>
            <CardContent>
              <Textarea
                placeholder="Введите HTML для Email или текст для Push/SMS..."
                value={template.body}
                onChange={e => setField('body', e.target.value)}
                className="h-64"
              />
            </CardContent>
          </Card>
        </div>

        {/* Правая панель: Превью */}
        <div>
          <TemplatePreview {...template} />
        </div>
      </div>
    </>
  );
}