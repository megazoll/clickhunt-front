import React, { useState, useCallback, useRef } from 'react';
import { useParams } from 'react-router-dom';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  ReactFlowInstance,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { CustomNode } from './CustomNode';
import { AiAssistant } from '@/components/shared/AiAssistant';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check, Play, Mail, Clock, GitFork, Sparkles } from 'lucide-react';

const DraggableNode = ({ type, label, icon: Icon, nodeType }: any) => {
  const onDragStart = (event: React.DragEvent, nodeData: any) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="flex items-center gap-3 p-3 mb-2 bg-white border rounded-lg cursor-move hover:bg-gray-50 transition-colors"
      draggable
      onDragStart={(e) => onDragStart(e, { type, label, nodeType })}
    >
      <div className="p-2 bg-blue-100 rounded-md">
        <Icon className="h-4 w-4 text-blue-600" />
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

// Определяем наши кастомные типы узлов
const nodeTypes = {
  trigger: CustomNode,
  action: CustomNode,
  logic: CustomNode,
};

// Начальные узлы для нового сценария
const initialNodes = [{ id: '1', type: 'trigger', position: { x: 400, y: 50 }, data: { label: 'Начальный триггер' } }];

export function ScenarioBuilderPage() {
  const { id } = useParams();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // Логика Drag & Drop
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    if (!reactFlowInstance || !reactFlowWrapper.current) return;

    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
    const typeData = JSON.parse(event.dataTransfer.getData('application/reactflow'));

    const position = reactFlowInstance.project({
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    });

    const newNode = {
      id: `${typeData.type}-${Date.now()}`,
      type: typeData.nodeType,
      position,
      data: { type: typeData.type, label: typeData.label },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [reactFlowInstance]);

  // ИИ-ФИШКА №1: Генерация сценария по цели
  const handleAiScenarioGeneration = () => {
    alert('ИИ генерирует сценарий "Реактивация спящих"...');
    // Мокируем ответ от ИИ
    const aiNodes = [
        { id: 'trigger-ai', type: 'trigger', position: { x: 400, y: 50 }, data: { type: 'inactive', label: 'Неактивен 90 дней' } },
        { id: 'action-ai-1', type: 'action', position: { x: 400, y: 200 }, data: { type: 'email', label: 'Отправить Email "Мы скучаем!"' } },
        { id: 'split-ai-1', type: 'logic', position: { x: 400, y: 350 }, data: { type: 'ai_split', label: 'ИИ-Сплит: Вероятность покупки' } },
        { id: 'action-ai-yes', type: 'action', position: { x: 200, y: 500 }, data: { type: 'push', label: 'Push со скидкой 20%' } },
        { id: 'action-ai-no', type: 'action', position: { x: 600, y: 500 }, data: { type: 'tag', label: 'Добавить в сегмент "На удаление"' } },
    ];
    const aiEdges = [
        { id: 'e-tai-aai1', source: 'trigger-ai', target: 'action-ai-1', animated: true },
        { id: 'e-aai1-sai1', source: 'action-ai-1', target: 'split-ai-1', animated: true },
        { id: 'e-sai1-aaiY', source: 'split-ai-1', target: 'action-ai-yes', label: 'Высокая >70%' },
        { id: 'e-sai1-aaiN', source: 'split-ai-1', target: 'action-ai-no', label: 'Низкая <70%' },
    ];
    setNodes(aiNodes);
    setEdges(aiEdges);
  };

  return (
    <ReactFlowProvider>
      <PageHeader title={id === 'new' ? 'Новый сценарий' : 'Редактирование сценария'}>
        <Button variant="outline">Сохранить</Button>
        <Button><Check className="mr-2 h-4 w-4" /> Запустить</Button>
      </PageHeader>

      {/* ИИ-помощник для генерации сценария */}
      <div className="mb-4">
        <AiAssistant onGenerate={handleAiScenarioGeneration} channel="Email" />
      </div>

      <div className="flex h-[calc(100vh-18rem)] border rounded-lg bg-background">
        {/* Левая панель с DraggableNode */}
        <aside className="w-80 p-4 border-r bg-slate-50">
          <h3 className="font-semibold mb-4">Элементы сценария</h3>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2 text-green-700">Триггеры</h4>
              <DraggableNode type="registration" label="Регистрация" icon={Play} nodeType="trigger" />
              <DraggableNode type="abandoned_cart" label="Бросил корзину" icon={Play} nodeType="trigger" />
              <DraggableNode type="inactive" label="Неактивен N дней" icon={Play} nodeType="trigger" />
            </div>

            <div>
              <h4 className="text-sm font-medium mb-2 text-blue-700">Действия</h4>
              <DraggableNode type="email" label="Отправить Email" icon={Mail} nodeType="action" />
              <DraggableNode type="push" label="Push-уведомление" icon={Mail} nodeType="action" />
              <DraggableNode type="tag" label="Добавить тег" icon={Mail} nodeType="action" />
            </div>

            <div>
              <h4 className="text-sm font-medium mb-2 text-yellow-700">Логика</h4>
              <DraggableNode type="delay" label="Задержка" icon={Clock} nodeType="logic" />
              <DraggableNode type="split" label="Условие" icon={GitFork} nodeType="logic" />
              {/* ИИ-ФИШКА №2: Узел "ИИ-Сплит" */}
              <DraggableNode type="ai_split" label="ИИ-Сплит" icon={Sparkles} nodeType="logic" />
            </div>
          </div>
        </aside>

        <main className="flex-1" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={(_, node) => setSelectedNode(node)}
            nodeTypes={nodeTypes}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          </ReactFlow>
        </main>

        {/* Правая панель: Настройки */}
        <aside className="w-80 p-4 border-l bg-slate-50">
          <h3 className="font-semibold mb-4">Настройки блока</h3>
          {selectedNode?.data.type === 'delay' && (
            <Card>
              <CardHeader><CardTitle>Настройка задержки</CardTitle></CardHeader>
              <CardContent>
                {/* ИИ-ФИШКА №3: Оптимизация времени отправки */}
                <Tabs defaultValue="manual">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="manual">Ручная</TabsTrigger>
                        <TabsTrigger value="ai">ИИ-оптимизация</TabsTrigger>
                    </TabsList>
                </Tabs>
                <div className="mt-4">
                    <p className="text-sm text-muted-foreground">ИИ отправит сообщение в момент, когда пользователь наиболее вероятно его откроет (в течение 24ч).</p>
                </div>
              </CardContent>
            </Card>
          )}
           {selectedNode?.data.type === 'email' && (
            <Card>
              <CardHeader><CardTitle>Настройка Email</CardTitle></CardHeader>
              <CardContent>
                <Label>Выберите шаблон</Label>
                <Select><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="tpl_1">Приветственное письмо</SelectItem>
                    <SelectItem value="tpl_2">Брошенная корзина</SelectItem>
                </SelectContent></Select>
              </CardContent>
            </Card>
           )}
        </aside>
      </div>
    </ReactFlowProvider>
  );
}