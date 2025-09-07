import { useNavigate } from 'react-router-dom';
import { useTemplates } from '@/api/hooks/useCampaigns';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mail, MessageSquare, Send } from "lucide-react";
import type { Template } from '@/api/types';

const channelIcons: Record<Template['channel'], React.ElementType> = {
  Email: Mail,
  Push: Send,
  SMS: MessageSquare,
};

export function TemplatesPage() {
  const navigate = useNavigate();
  const { data: templates, isPending } = useTemplates();

  if (isPending) {
    return <div className="flex justify-center items-center h-80"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {templates?.map((template) => {
        const Icon = channelIcons[template.channel];
        return (
          <Card
            key={template.id}
            onClick={() => navigate(`/campaigns/templates/${template.id}`)}
            className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col"
          >
            <CardHeader>
              <CardTitle className="text-base font-semibold">{template.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow text-sm text-muted-foreground">
              {/* Простое превью содержимого */}
              <p className="line-clamp-3">
                {template.channel === 'Email' ? template.subject : template.body}
              </p>
            </CardContent>
            <CardFooter>
              <Badge variant="secondary" className="flex items-center gap-1.5">
                <Icon className="h-3 w-3" />
                {template.channel}
              </Badge>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}