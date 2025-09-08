import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function AiSplitSettings({ data, onChange }: any) {
  return (
    <div className="space-y-4">
      <div>
        <Label>Предиктивная модель</Label>
        <Select value={data.predictionType} onValueChange={v => onChange({ predictionType: v })}>
          <SelectTrigger><SelectValue/></SelectTrigger>
          <SelectContent>
            <SelectItem value="purchase_probability">Вероятность покупки</SelectItem>
            <SelectItem value="churn_risk">Риск оттока</SelectItem>
            <SelectItem value="predicted_ltv">Прогнозируемая LTV</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Пороговое значение (Больше чем)</Label>
        <Input
          type="number"
          value={data.threshold}
          onChange={e => onChange({ threshold: parseInt(e.target.value, 10)})}
          placeholder={data.predictionType === 'predicted_ltv' ? '₽' : '%'}
        />
      </div>
      <div className="text-sm text-muted-foreground">
        <p>Клиенты с показателем выше порога пойдут по ветке "Да", остальные по ветке "Нет".</p>
      </div>
    </div>
  );
}