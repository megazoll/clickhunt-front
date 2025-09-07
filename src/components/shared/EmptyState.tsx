// src/components/shared/EmptyState.tsx

import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-80">
      <div className="bg-slate-100 p-3 rounded-full mb-4">
        <Icon className="h-8 w-8 text-slate-500" />
      </div>
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-muted-foreground mb-4 max-w-sm">{description}</p>
      {actionText && onAction && (
        <Button onClick={onAction}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {actionText}
        </Button>
      )}
    </div>
  );
}