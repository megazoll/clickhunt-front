import React, { useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css'; // Обязательные стили для React Flow

import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Play, Send, Check, Settings2, Clock, Mail } from 'lucide-react';

// Начальные данные для демонстрации
const initialNodes = [
  { id: '1', type: 'input', data: { label: 'Триггер: Бросил корзину', icon: Play }, position: { x: 250, y: 5 } },
  { id: '2', data: { label: 'Задержка: 1 час', icon: Clock }, position: { x: 250, y: 125 } },
  { id: '3', data: { label: 'Отправить Email: "Забыли товары?"', icon: Mail }, position: { x: 250, y: 250 } },
];
const initialEdges = [{ id: 'e1-2', source: '1', target: '2' }, { id: 'e2-3', source: '2', target: '3' }];

// Компонент для элемента в боковой панели, который можно перетаскивать
const DraggableNode = ({ type, label, icon: Icon }: { type: string; label: string; icon: React.ElementType }) => {
  const onDragStart = (event: React.DragEvent<HTMLDivElement>, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="flex items-center p-3 border rounded-md bg-white cursor-grab hover:bg-accent"
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      <Icon className="h-5 w-5 mr-3 text-primary" />
      <span>{label}</span>
    </div>
  );
};


export function ScenarioBuilderPage() {
  const { id } = useParams(); // 'new' или ID сценария
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = (_: React.MouseEvent, node: any) => {
    setSelectedNode(node);
  };

  return (
    <>
      <PageHeader title={id === 'new' ? 'Новый сценарий' : 'Редактирование сценария'}>
        <Button variant="outline">Сохранить черновик</Button>
        <Button><Check className="mr-2 h-4 w-4" /> Сохранить и запустить</Button>
      </PageHeader>

      <div className="flex h-[calc(100vh-12rem)] border rounded-lg bg-background">
        {/* Левая панель: Блоки для перетаскивания */}
        <aside className="w-64 p-4 border-r bg-slate-50 space-y-3">
          <h3 className="font-semibold">Триггеры</h3>
          <DraggableNode type="input" label="Регистрация" icon={Play} />
          
          <Separator className="my-4" />
          
          <h3 className="font-semibold">Действия</h3>
          <DraggableNode type="default" label="Отправить Email" icon={Mail} />
          <DraggableNode type="default" label="Отправить Push" icon={Send} />
          
          <Separator className="my-4" />

          <h3 className="font-semibold">Логика</h3>
          <DraggableNode type="default" label="Задержка" icon={Clock} />
          <DraggableNode type="default" label="Условие" icon={Settings2} />
        </aside>

        {/* Центральная панель: Холст React Flow */}
        <main className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
          </ReactFlow>
        </main>

        {/* Правая панель: Настройки выбранного блока */}
        <aside className="w-80 p-4 border-l bg-slate-50">
          <h3 className="font-semibold mb-4">Настройки блока</h3>
          {selectedNode ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{selectedNode.data.label}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="node-label">Название блока</Label>
                  <Input id="node-label" defaultValue={selectedNode.data.label} />
                </div>
                {/* Здесь будут специфичные настройки для каждого типа блока */}
                <div className="space-y-2">
                  <Label>Email шаблон</Label>
                  <p className="text-sm text-muted-foreground">Здесь будет селектор шаблонов...</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="text-center text-sm text-muted-foreground mt-10">
              <p>Выберите блок на холсте, чтобы увидеть его настройки.</p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}