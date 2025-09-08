import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Mail, Clock, GitFork, Sparkles, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

const nodeIcons = {
  trigger: Play,
  email: Mail,
  delay: Clock,
  split: GitFork,
  ai_split: Sparkles,
  tag: Tag,
};

const nodeColors = {
  trigger: 'bg-green-100 border-green-300',
  action: 'bg-blue-100 border-blue-300',
  logic: 'bg-yellow-100 border-yellow-300',
};

export function CustomNode({ data, type }: NodeProps) {
  const Icon = nodeIcons[data.type as keyof typeof nodeIcons] || Play;
  const colorClass = nodeColors[type as keyof typeof nodeColors] || 'bg-gray-100 border-gray-300';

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
      <Handle type="source" position={Position.Bottom} className="!bg-slate-400" />
    </>
  );
}