import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function DelaySettings({ data, onChange }: any) {
  return (
    <div className="space-y-4">
      <Tabs value={data.mode} onValueChange={(v) => onChange({ mode: v })}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="manual">Ручная</TabsTrigger>
          <TabsTrigger value="ai_optimized">ИИ-оптимизация</TabsTrigger>
        </TabsList>
      </Tabs>
      {data.mode === 'manual' ? (
        <div className="flex gap-2">
          <Input type="number" value={data.duration} onChange={e => onChange({ duration: parseInt(e.target.value, 10)})} className="w-24"/>
          <Select value={data.unit} onValueChange={v => onChange({ unit: v })}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              <SelectItem value="minutes">Минут</SelectItem>
              <SelectItem value="hours">Часов</SelectItem>
              <SelectItem value="days">Дней</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ) : (
        <p className="text-sm p-3 bg-slate-100 rounded-md">🤖 ИИ отправит сообщение в момент, когда пользователь наиболее вероятно его откроет (в течение 24ч).</p>
      )}
    </div>
  );
}