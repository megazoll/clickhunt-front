import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sparkles, Send, Loader2, Search, ArrowRight } from 'lucide-react';

// Примеры запросов для подсказок
const examplePrompts = [
    "Покажи всех VIP клиентов из Москвы",
    "Какая кампания была самой прибыльной в прошлом месяце?",
    "Создай сегмент 'Риск оттока'",
    "Сколько было новых контактов за последние 7 дней?",
];

export function NlpAssistant({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!prompt) return;
    setIsLoading(true);
    // Имитация обработки запроса
    setTimeout(() => {
      alert(`Выполняю команду: "${prompt}"`);
      setIsLoading(false);
      setIsOpen(false);
    }, 1500);
  };

  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-6 w-6 text-primary"/>
            Спросите ClickHunt
          </DialogTitle>
          <DialogDescription>
            Задайте вопрос на естественном языке, и я найду данные или выполню команду.
          </DialogDescription>
        </DialogHeader>

        {/* Поле ввода */}
        <div className="flex items-center gap-2 mt-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Например, 'Сколько мы заработали вчера?'"
              className="pl-9"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
          </div>
          <Button onClick={handleSend} disabled={isLoading || !prompt}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>

        {/* Примеры запросов */}
        <div className="mt-6">
            <p className="text-sm font-semibold mb-3">Или попробуйте один из этих примеров:</p>
            <div className="space-y-2">
                {examplePrompts.map((example, i) => (
                    <button
                        key={i}
                        onClick={() => handleExampleClick(example)}
                        className="w-full text-left p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors flex items-center justify-between group"
                    >
                        <span className="text-sm">{example}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                ))}
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}