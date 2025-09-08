import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Mail, Clock, GitFork, Sparkles, Tag, Webhook, MessageSquare, Smartphone, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AbSplitNodeData } from '@/api/types';

const nodeIcons = {
  trigger: Play,
  email: Mail,
  delay: Clock,
  split: GitFork,
  ai_split: Sparkles,
  tag: Tag,
  webhook: Webhook,
  sms: MessageSquare,
  in_app: Smartphone,
  update_segment: UserPlus,
  condition: GitFork,
  ab_split: GitFork,
};

const nodeColors = {
  trigger: 'bg-green-100 border-green-300',
  action: 'bg-blue-100 border-blue-300',
  logic: 'bg-yellow-100 border-yellow-300',
};

export function CustomNode({ data, type }: NodeProps) {
  const Icon = nodeIcons[data.type as keyof typeof nodeIcons] || Play;
  const colorClass = nodeColors[type as keyof typeof nodeColors] || 'bg-gray-100 border-gray-300';
  const isCondition = data.type === 'condition';

  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-slate-400" />
      <Card className={cn("w-64", colorClass)}>
        <CardContent className="p-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-md">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <span className="font-semibold">{data.label}</span>
          </div>
        </CardContent>
      </Card>

      {(() => {
        switch (data.type) {
          case 'condition':
            return (
              <>
                <Handle type="source" position={Position.Bottom} id="yes" style={{ left: '25%' }} className="!bg-green-500" />
                <Handle type="source" position={Position.Bottom} id="no" style={{ left: '75%' }} className="!bg-red-500" />
              </>
            );
          case 'ab_split':
            const variants = (data as AbSplitNodeData).variants || [{ id: 'a', percent: 50 }, { id: 'b', percent: 50 }];
            const step = 100 / (variants.length + 1);
            return (
              <>
                {variants.map((variant, index) => (
                  <Handle
                    key={variant.id}
                    type="source"
                    position={Position.Bottom}
                    id={variant.id}
                    style={{ left: `${step * (index + 1)}%` }}
                    className="!bg-blue-500"
                  />
                ))}
              </>
            );
          default:
            return <Handle type="source" position={Position.Bottom} className="!bg-slate-400" />;
        }
      })()}
    </>
  );
}