import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function TriggerSettings({ data, onChange }: any) {
  switch(data.type) {
    case 'abandoned_cart':
      return (
        <div className="space-y-4">
          <div>
            <Label>Запускать через (минут)</Label>
            <Input
              type="number"
              placeholder="30"
              value={data.delayMinutes || ''}
              onChange={e => onChange({ delayMinutes: parseInt(e.target.value, 10) })}
            />
          </div>
          <div>
            <Label>Сумма корзины больше чем (₽)</Label>
            <Input
              type="number"
              placeholder="1000"
              value={data.minCartValue || ''}
              onChange={e => onChange({ minCartValue: parseInt(e.target.value, 10) })}
            />
          </div>
        </div>
      );

    case 'page_view':
      return (
        <div className="space-y-4">
          <div>
            <Label>URL содержит</Label>
            <Input
              placeholder="/products/shoes"
              value={data.urlPattern || ''}
              onChange={e => onChange({ urlPattern: e.target.value })}
            />
          </div>
        </div>
      );

    case 'segment_entry':
      return (
        <div>
          <Label>Выберите сегмент</Label>
          <Select value={data.segmentId || ''} onValueChange={v => onChange({ segmentId: v })}>
            <SelectTrigger><SelectValue placeholder="Сегмент..."/></SelectTrigger>
            <SelectContent>
              <SelectItem value="seg_1">VIP Клиенты</SelectItem>
              <SelectItem value="seg_2">Новички</SelectItem>
              <SelectItem value="seg_ai_1">ИИ: Высокая вероятность покупки</SelectItem>
              <SelectItem value="seg_ai_2">ИИ: Риск оттока</SelectItem>
            </SelectContent>
          </Select>
        </div>
      );

    default:
      return <p className="text-sm text-muted-foreground">Для этого триггера нет дополнительных настроек.</p>;
  }
}