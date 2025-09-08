import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2 } from 'lucide-react';

interface AiAssistantProps {
  onGenerate: (goal: string) => void;
  channel?: string;
}

export function AiAssistant({ onGenerate, channel = 'Email' }: AiAssistantProps) {
  const [goal, setGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!goal.trim()) return;

    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      onGenerate(goal);
      setIsGenerating(false);
      setGoal('');
    }, 2000);
  };

  return (
    <Card className="mb-4 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-purple-600" />
          ИИ-помощник по созданию сценариев
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Label htmlFor="ai-goal">Опишите вашу цель</Label>
          <Input
            id="ai-goal"
            placeholder={`Например: "Реактивировать клиентов, которые не покупали 90 дней"`}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="border-purple-200 focus:border-purple-400"
          />
          <Button
            onClick={handleGenerate}
            disabled={!goal.trim() || isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Генерирую сценарий...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Сгенерировать сценарий
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            ИИ проанализирует вашу цель и создаст оптимальную последовательность действий для канала {channel}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}