import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export function TagSettings({ data, onChange }: any) {
  return (
    <div className="space-y-4">
      <RadioGroup value={data.action} onValueChange={v => onChange({ action: v })}>
        <div className="flex items-center space-x-2"><RadioGroupItem value="add" id="add"/><Label htmlFor="add">Добавить тег</Label></div>
        <div className="flex items-center space-x-2"><RadioGroupItem value="remove" id="remove"/><Label htmlFor="remove">Удалить тег</Label></div>
      </RadioGroup>
      <Input value={data.tagName} onChange={e => onChange({ tagName: e.target.value })} placeholder="Название тега"/>
    </div>
  );
}