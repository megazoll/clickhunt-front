import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, Plus } from 'lucide-react';
import type { ConditionRule } from '@/api/types';

export function ConditionSettings({ data, onChange }: any) {
  const handleRuleChange = (index: number, field: keyof ConditionRule, value: any) => {
    const newRules = [...data.rules];
    newRules[index] = { ...newRules[index], [field]: value };
    onChange({ rules: newRules });
  };

  const addRule = () => {
    const newRule: ConditionRule = { id: `r${Date.now()}`, parameter: 'tag', operator: 'exists', value: '' };
    onChange({ rules: [...data.rules, newRule] });
  };

  const removeRule = (index: number) => {
    onChange({ rules: data.rules.filter((_: any, i: number) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <Tabs value={data.logic} onValueChange={(v) => onChange({ logic: v })}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="and">Все условия (И)</TabsTrigger>
          <TabsTrigger value="or">Любое условие (ИЛИ)</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-3">
        {data.rules.map((rule: ConditionRule, index: number) => (
          <div key={rule.id} className="flex items-center gap-2 p-2 border rounded-md">
            <Select value={rule.parameter} onValueChange={(v) => handleRuleChange(index, 'parameter', v)}>
              <SelectTrigger><SelectValue/></SelectTrigger>
              <SelectContent><SelectItem value="segment">Сегмент</SelectItem><SelectItem value="tag">Тег</SelectItem></SelectContent>
            </Select>
            <Select value={rule.operator} onValueChange={(v) => handleRuleChange(index, 'operator', v)}>
              <SelectTrigger><SelectValue/></SelectTrigger>
              <SelectContent><SelectItem value="in">входит в</SelectItem><SelectItem value="not_in">не входит в</SelectItem></SelectContent>
            </Select>
            <Input value={rule.value ?? ''} onChange={(e) => handleRuleChange(index, 'value', e.target.value)} placeholder="ID или название"/>
            <Button variant="ghost" size="icon" onClick={() => removeRule(index)}><Trash2 className="h-4 w-4"/></Button>
          </div>
        ))}
      </div>
      <Button variant="outline" className="w-full" onClick={addRule}><Plus className="mr-2 h-4 w-4"/> Добавить правило</Button>
    </div>
  );
}