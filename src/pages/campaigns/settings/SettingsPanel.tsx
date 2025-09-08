import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { DelaySettings } from './DelaySettings';
import { EmailSettings } from './EmailSettings';
import { ConditionSettings } from './ConditionSettings';
import { TagSettings } from './TagSettings';
import { WebhookSettings } from './WebhookSettings';
import { TriggerSettings } from './TriggerSettings';
import { AiSplitSettings } from './AiSplitSettings';
import { AbSplitSettings } from './AbSplitSettings';
import type { Node } from 'reactflow';
import type { ScenarioNodeData } from '@/api/types';

interface SettingsPanelProps {
  selectedNode: Node<ScenarioNodeData> | null;
  onNodeDataChange: (data: Partial<ScenarioNodeData>) => void;
}

export function SettingsPanel({ selectedNode, onNodeDataChange }: SettingsPanelProps) {
  if (!selectedNode) {
    return (
      <Card>
        <CardContent className="p-4 text-center text-sm text-muted-foreground">
          Выберите узел на холсте для его настройки.
        </CardContent>
      </Card>
    );
  }

  const { type, label } = selectedNode.data;

  const renderSettings = () => {
    // Сначала проверяем общий тип узла
    if (selectedNode.type === 'trigger') {
      return <TriggerSettings data={selectedNode.data} onChange={onNodeDataChange} />;
    }

    // Затем проверяем детальный тип из data
    switch(type) {
      case 'delay':
        return <DelaySettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'email':
        return <EmailSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'condition':
        return <ConditionSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'tag':
        return <TagSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'webhook':
        return <WebhookSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'ai_split':
        return <AiSplitSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      case 'ab_split':
        return <AbSplitSettings data={selectedNode.data} onChange={onNodeDataChange} />;
      default:
        // Для простых действий, таких как Push, SMS, In-App
        if (['push', 'sms', 'in_app'].includes(type)) {
          return (
            <div className="space-y-4">
              <div>
                <Label>Заголовок</Label>
                <Input
                  placeholder="Ваш заголовок..."
                  value={selectedNode.data.title || ''}
                  onChange={e => onNodeDataChange({ title: e.target.value })}
                />
              </div>
              <div>
                <Label>Текст</Label>
                <Textarea
                  placeholder="Текст сообщения..."
                  value={selectedNode.data.text || ''}
                  onChange={e => onNodeDataChange({ text: e.target.value })}
                />
              </div>
            </div>
          );
        }
        return <p className="text-sm text-muted-foreground">Для этого узла нет дополнительных настроек.</p>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {renderSettings()}
      </CardContent>
    </Card>
  );
}