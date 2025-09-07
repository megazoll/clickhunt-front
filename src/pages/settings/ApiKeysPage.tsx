import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, KeyRound, Trash2 } from "lucide-react";

const apiKeys = [
  { id: 1, name: "Ключ для интеграции с CRM", key: "sk_live_************************abcd", created: "15 августа 2025" },
  { id: 2, name: "Тестовый ключ", key: "sk_test_************************1234", created: "10 июля 2025" },
];

export function ApiKeysPage() {
  return (
    <>
      <Card>
        <CardHeader>
            <CardTitle>Активные ключи</CardTitle>
            <CardDescription>Храните ваши ключи в безопасности и никогда не публикуйте их в открытом доступе.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {apiKeys.map(key => (
                <div key={key.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                        <KeyRound className="h-8 w-8 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">{key.name}</p>
                            <p className="font-mono text-sm text-muted-foreground">{key.key}</p>
                            <p className="text-xs text-muted-foreground">Создан: {key.created}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon"><Copy className="h-4 w-4"/></Button>
                        <Button variant="destructive" size="icon"><Trash2 className="h-4 w-4"/></Button>
                    </div>
                </div>
            ))}
        </CardContent>
      </Card>
    </>
  );
}