import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Sparkles, CheckCircle2, XCircle } from 'lucide-react';
import { useSubjectAnalyzer } from '@/api/hooks/useCampaigns';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

interface SubjectGraderProps {
  subject: string;
}

export function SubjectGrader({ subject }: SubjectGraderProps) {
  const debouncedSubject = useDebounce(subject, 1000); // Анализируем с задержкой в 1 сек
  const { mutate: analyze, isPending, data: analysis } = useSubjectAnalyzer();

  useEffect(() => {
    if (debouncedSubject && debouncedSubject.length > 5) {
      analyze(debouncedSubject);
    }
  }, [debouncedSubject, analyze]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  }

  if (!debouncedSubject) {
    return (
        <Card className="bg-slate-50 border-dashed">
            <CardContent className="p-4 text-center text-sm text-muted-foreground">
                Начните вводить тему письма, и ИИ-анализатор ее оценит.
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-semibold">Оценка темы письма</span>
          </div>
          {isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : analysis ? (
            <span className={cn("text-2xl font-bold", getScoreColor(analysis.score))}>
              {analysis.score}/100
            </span>
          ) : null}
        </div>

        {analysis && !isPending && (
            <div className="mt-4 space-y-2">
                {analysis.suggestions.map((suggestion, index) => {
                    const isPositive = suggestion.toLowerCase().includes('отлично') || suggestion.toLowerCase().includes('супер');
                    return (
                        <div key={index} className="flex items-start gap-2 text-sm">
                            {isPositive ? <CheckCircle2 className="h-4 w-4 mt-0.5 text-green-500 flex-shrink-0"/> : <XCircle className="h-4 w-4 mt-0.5 text-yellow-600 flex-shrink-0"/>}
                            <span className="text-muted-foreground">{suggestion}</span>
                        </div>
                    )
                })}
            </div>
        )}
      </CardContent>
    </Card>
  );
}