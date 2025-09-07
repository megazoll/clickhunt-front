import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface AiAssistantProps {
  channel: 'Email' | 'Push' | 'SMS';
  onGenerate: (content: { subject: string | null; body: string }) => void;
}

export function AiAssistant({ channel, onGenerate }: AiAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const { data } = await axios.post('/api/ai/generate-template', { prompt, channel });
      onGenerate(data);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Alert>
      <Sparkles className="h-4 w-4" />
      <AlertTitle>ИИ-помощник</AlertTitle>
      <AlertDescription className="mt-2 space-y-3">
        <Textarea
          placeholder="Опишите, какой текст вы хотите получить. Например: 'дружелюбное приветственное письмо для новых подписчиков со скидкой 15%'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
        />
        <Button onClick={handleGenerate} disabled={isGenerating || !prompt} className="w-full">
          {isGenerating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Сгенерировать
        </Button>
      </AlertDescription>
    </Alert>
  );
}