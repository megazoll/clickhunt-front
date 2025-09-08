import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function WebhookSettings({ data, onChange }: any) {
    return (
        <div className="space-y-4">
            <div><Label>URL</Label><Input value={data.url} onChange={e => onChange({ url: e.target.value })} placeholder="https://..."/></div>
            <div><Label>Метод</Label>
                <Select value={data.method} onValueChange={v => onChange({ method: v })}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent><SelectItem value="POST">POST</SelectItem><SelectItem value="GET">GET</SelectItem><SelectItem value="PUT">PUT</SelectItem></SelectContent>
                </Select>
            </div>
            <div><Label>Тело запроса (JSON)</Label><Textarea value={data.body} onChange={e => onChange({ body: e.target.value })} placeholder={`{ "user": "{{ contact.email }}" }`}/></div>
        </div>
    );
}