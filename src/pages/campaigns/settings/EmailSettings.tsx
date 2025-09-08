import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTemplates } from '@/api/hooks/useCampaigns';

export function EmailSettings({ data, onChange }: any) {
    const { data: templates } = useTemplates();
    return (
        <Select value={data.templateId} onValueChange={v => onChange({ templateId: v })}>
            <SelectTrigger><SelectValue placeholder="Выберите шаблон"/></SelectTrigger>
            <SelectContent>
                {templates?.filter(t => t.channel === 'Email').map(t => (
                    <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}