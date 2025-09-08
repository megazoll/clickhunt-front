import { useCampaignExecutions } from '@/api/hooks/useCustomers';
import { Loader2, Mail, Rocket, Send, CheckCircle, Eye, MousePointerClick } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const actionIcons = { email: Mail, push: Send, sms: Mail, tag: Mail, webhook: Rocket };
const statusMeta = {
    sent: { label: "Отправлено", color: "bg-gray-200 text-gray-800", icon: Send },
    delivered: { label: "Доставлено", color: "bg-blue-200 text-blue-800", icon: CheckCircle },
    opened: { label: "Открыто", color: "bg-green-200 text-green-800", icon: Eye },
    clicked: { label: "Клик", color: "bg-yellow-200 text-yellow-800", icon: MousePointerClick },
    completed: { label: "Выполнено", color: "bg-green-200 text-green-800", icon: CheckCircle },
    failed: { label: "Ошибка", color: "bg-red-200 text-red-800", icon: Mail },
};

export function CampaignExecutionsTab({ customerId }: { customerId: string }) {
  const { data: executions, isPending } = useCampaignExecutions(customerId);

  if (isPending) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!executions || executions.length === 0) {
    return <p className="text-center text-muted-foreground p-8">Этот пользователь еще не участвовал ни в одной кампании.</p>;
  }

  return (
    <div className="space-y-6">
      {executions.map(exec => {
        const Icon = actionIcons[exec.actionType] || Rocket;
        const status = statusMeta[exec.status] || statusMeta.completed;
        return (
            <div key={exec.id} className="flex gap-4">
                <div className="flex-shrink-0 bg-slate-100 rounded-full p-2 h-9 w-9 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-slate-500" />
                </div>
                <div className="flex-grow">
                    <p className="font-medium">{exec.nodeLabel}</p>
                    <p className="text-sm text-muted-foreground">
                        в сценарии <a href="#" className="text-primary hover:underline">{exec.scenarioName}</a>
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <Badge className={cn("border-transparent", status.color)}>{status.label}</Badge>
                        <span className="text-xs text-muted-foreground">
                            {format(new Date(exec.timestamp), "d MMMM yyyy, HH:mm", { locale: ru })}
                        </span>
                    </div>
                </div>
            </div>
        )
      })}
    </div>
  );
}