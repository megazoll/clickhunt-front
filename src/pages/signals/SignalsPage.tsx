import { useSignals } from '@/api/hooks/useSignals';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { SignalCard } from '@/components/shared/SignalCard';
import { Loader2, BellRing } from 'lucide-react';

export function SignalsPage() {
  const { data: signals, isPending } = useSignals();

  const renderContent = () => {
    if (isPending) {
      return (
        <div className="flex justify-center items-center h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="mt-4 text-muted-foreground">Анализируем данные в реальном времени...</p>
          </div>
        </div>
      );
    }

    if (!signals || signals.length === 0) {
      return (
        <EmptyState
          icon={BellRing}
          title="Новых сигналов нет"
          description="Наша ИИ-система постоянно анализирует поток событий. Как только мы обнаружим важную возможность или проблему, вы увидите ее здесь."
        />
      );
    }

    return (
      <div className="space-y-6">
        {signals.map(signal => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Умные Сигналы"
        description="Ваш ИИ-ассистент, который находит важные инсайты в потоке данных."
      />
      {renderContent()}
    </>
  );
}