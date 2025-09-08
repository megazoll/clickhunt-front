import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Trash2, Plus } from 'lucide-react';
import type { AbSplitVariant } from '@/api/types';

interface AbSplitSettingsProps {
  data: { variants?: AbSplitVariant[] };
  onChange: (data: Partial<{ variants: AbSplitVariant[] }>) => void;
}

export function AbSplitSettings({ data, onChange }: AbSplitSettingsProps) {
  const handlePercentChange = (index: number, value: number) => {
    const newVariants = [...data.variants];
    newVariants[index].percent = value;
    onChange({ variants: newVariants });
  };

  const addVariant = () => {
    const newVariant: AbSplitVariant = { id: `v${Date.now()}`, percent: 0 };
    onChange({ variants: [...data.variants, newVariant] });
  };

  const removeVariant = (index: number) => {
    onChange({ variants: data.variants.filter((_: any, i: number) => i !== index) });
  };

  const totalPercent = data.variants?.reduce((sum: number, variant: AbSplitVariant) => sum + variant.percent, 0) || 0;

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        <p>Общий процент распределения: <span className={totalPercent === 100 ? 'text-green-600' : 'text-red-600'}>{totalPercent}%</span></p>
        {totalPercent !== 100 && <p className="text-red-500">Сумма должна быть равна 100%</p>}
      </div>

      {data.variants?.map((variant: AbSplitVariant, index: number) => (
        <div key={variant.id} className="p-3 border rounded-md">
          <div className="flex items-center justify-between mb-2">
            <p className="font-medium">Ветка {String.fromCharCode(65 + index)}</p>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                className="w-20"
                value={variant.percent}
                onChange={e => handlePercentChange(index, parseInt(e.target.value, 10) || 0)}
                min="0"
                max="100"
              />
              <span className="text-muted-foreground">%</span>
              {data.variants.length > 2 && (
                <Button variant="ghost" size="icon" onClick={() => removeVariant(index)}>
                  <Trash2 className="h-4 w-4"/>
                </Button>
              )}
            </div>
          </div>
          <Slider
            value={[variant.percent]}
            onValueChange={(v) => handlePercentChange(index, v[0])}
            max={100}
            step={1}
            className="mt-2"
          />
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addVariant}>
        <Plus className="mr-2 h-4 w-4"/> Добавить ветку
      </Button>
    </div>
  );
}