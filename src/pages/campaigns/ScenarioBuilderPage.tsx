import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactFlow, {
  Controls,
  MiniMap,
  Background,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowInstance,
  BackgroundVariant,
  Node,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { CustomNode } from './CustomNode';
import { SettingsPanel } from './settings/SettingsPanel';
import { useScenarioDetail } from '@/api/hooks/useCampaigns';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Check, Play, Mail, Clock, GitMerge, Sparkles, Send, MessageSquare, Smartphone, Tag, UserPlus, Webhook, TestTube, Loader2 } from 'lucide-react';
import type { ScenarioNodeData } from '@/api/types';

const nodeTypes = { trigger: CustomNode, action: CustomNode, logic: CustomNode };

// Стартовый узел для совершенно нового сценария
const initialNodesForNewScenario: Node<ScenarioNodeData>[] = [
    { id: 'start-trigger', type: 'trigger', position: { x: 400, y: 50 }, data: { type: 'registration', label: 'Триггер: Регистрация' } }
];

const DraggableNode = ({ type, label, icon: Icon, nodeType, onDragStart }: any) => {
    return (
        <div
            className="flex items-center p-3 border rounded-md bg-white cursor-grab hover:bg-accent"
            onDragStart={(event) => onDragStart(event, { type, label, nodeType })}
            draggable
        >
            <Icon className="h-5 w-5 mr-3 text-primary" />
            <span>{label}</span>
        </div>
    );
};

// Helper для генерации лейблов
const generateLabel = (data: any) => {
    switch (data.type) {
        case 'delay':
            if (data.mode === 'manual') {
                const unitLabels = { minutes: 'мин', hours: 'ч', days: 'д' };
                return `Задержка ${data.duration} ${unitLabels[data.unit] || data.unit}`;
            }
            return 'Задержка (ИИ)';
        case 'tag':
            return data.action === 'add' ? `Добавить тег "${data.tagName}"` : `Удалить тег "${data.tagName}"`;
        case 'webhook':
            return `Webhook: ${data.method} ${data.url}`;
        case 'condition':
            const ruleCount = data.rules?.length || 0;
            return `Условие (${ruleCount} правил${data.logic === 'and' ? ', И' : ', ИЛИ'})`;
        case 'email':
            return data.templateId ? `Email: ${data.templateId}` : 'Отправить Email';
        default:
            return data.label;
    }
}

export function ScenarioBuilderPage() {
  const { id } = useParams<{id: string}>();
  const isNew = id === 'new';

  // ▼▼▼ КЛЮЧЕВОЕ ИСПРАВЛЕНИЕ №1: Загружаем данные только для существующих сценариев ▼▼▼
  const { data: scenarioData, isPending: isLoading } = useScenarioDetail(isNew ? undefined : id);

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodesForNewScenario);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // Загружаем данные из хука, когда они появляются (только в режиме редактирования)
  useEffect(() => {
    if (scenarioData) {
      setNodes(scenarioData.nodes || []);
      setEdges(scenarioData.edges || []);
    } else if (isNew) {
      // Сбрасываем до начального состояния, если перешли с редактирования на создание
      setNodes(initialNodesForNewScenario);
      setEdges([]);
    }
  }, [scenarioData, isNew, setNodes, setEdges]);

  // Обработчик для изменения данных в панели настроек
  const handleNodeDataChange = (updatedData: any) => {
    if (!selectedNode) return;
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === selectedNode.id) {
          const newData = { ...n.data, ...updatedData };
          return { ...n, data: { ...newData, label: generateLabel(newData) } };
        }
        return n;
      })
    );
  };

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragStart = (event: React.DragEvent, nodeInfo: any) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeInfo));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    if (!reactFlowInstance || !reactFlowWrapper.current) return;

    const typeData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
    const position = reactFlowInstance.screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    const newNode = {
      id: `${typeData.type}-${Date.now()}`,
      type: typeData.nodeType,
      position,
      data: { type: typeData.type, label: typeData.label },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [reactFlowInstance, setNodes]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // ▼▼▼ КЛЮЧЕВОЕ ИСПРАВЛЕНИЕ №2: Показываем загрузку только в режиме редактирования ▼▼▼
  if (!isNew && isLoading) {
    return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-10 w-10 animate-spin text-primary"/>
            <span className="ml-4 text-lg">Загрузка сценария...</span>
        </div>
    );
  }

  return (
    <ReactFlowProvider>
      <div className="flex flex-col h-[calc(100vh-6.5rem)]">
        <PageHeader title={isNew ? 'Новый сценарий' : (scenarioData?.name || '...')}>
            <Button variant="outline">Сохранить</Button>
            <Button><Check className="mr-2 h-4 w-4" /> Запустить</Button>
        </PageHeader>

        <div className="flex flex-1 overflow-hidden border rounded-lg bg-background">
          <aside className="w-64 border-r bg-slate-50 flex flex-col">
            <div className="p-4 border-b"><h3 className="font-semibold">Элементы сценария</h3></div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {/* --- ТРИГГЕРЫ --- */}
              <h4 className="text-sm font-semibold text-muted-foreground">Триггеры</h4>
              <DraggableNode type="registration" label="Регистрация" icon={Play} nodeType="trigger" onDragStart={onDragStart} />
              <DraggableNode type="abandoned_cart" label="Бросил корзину" icon={Play} nodeType="trigger" onDragStart={onDragStart} />
              <DraggableNode type="page_view" label="Посетил страницу" icon={Play} nodeType="trigger" onDragStart={onDragStart} />
              <DraggableNode type="segment_entry" label="Вошел в сегмент" icon={Play} nodeType="trigger" onDragStart={onDragStart} />

              <div className="py-2"><Separator /></div>

              {/* --- ДЕЙСТВИЯ --- */}
              <h4 className="text-sm font-semibold text-muted-foreground">Действия</h4>
              <p className="text-xs text-muted-foreground -mt-2 mb-2">Сообщения</p>
              <DraggableNode type="email" label="Отправить Email" icon={Mail} nodeType="action" onDragStart={onDragStart} />
              <DraggableNode type="push" label="Отправить Push" icon={Send} nodeType="action" onDragStart={onDragStart} />
              <DraggableNode type="sms" label="Отправить SMS" icon={MessageSquare} nodeType="action" onDragStart={onDragStart} />
              <DraggableNode type="in_app" label="In-App сообщение" icon={Smartphone} nodeType="action" onDragStart={onDragStart} />

              <p className="text-xs text-muted-foreground mt-3 mb-2">Управление профилем</p>
              <DraggableNode type="tag" label="Добавить/Удалить тег" icon={Tag} nodeType="action" onDragStart={onDragStart} />
              <DraggableNode type="update_segment" label="Изменить сегмент" icon={UserPlus} nodeType="action" onDragStart={onDragStart} />

              <p className="text-xs text-muted-foreground mt-3 mb-2">Интеграции</p>
              <DraggableNode type="webhook" label="Отправить Webhook" icon={Webhook} nodeType="action" onDragStart={onDragStart} />

              <div className="py-2"><Separator /></div>

              {/* --- ЛОГИКА --- */}
              <h4 className="text-sm font-semibold text-muted-foreground">Логика</h4>
              <DraggableNode type="delay" label="Задержка" icon={Clock} nodeType="logic" onDragStart={onDragStart} />
              <DraggableNode type="condition" label="Условие (If/Else)" icon={GitMerge} nodeType="logic" onDragStart={onDragStart} />
              <DraggableNode type="ab_split" label="A/B Сплит" icon={TestTube} nodeType="logic" onDragStart={onDragStart} />
              <DraggableNode type="ai_split" label="ИИ-Сплит" icon={Sparkles} nodeType="logic" onDragStart={onDragStart} />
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
              onPaneClick={() => setSelectedNode(null)}
              nodeTypes={nodeTypes}
              fitView
            >
              <Controls />
              <MiniMap />
              <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
            </ReactFlow>
          </main>

          <aside className="w-80 border-l bg-slate-50 flex flex-col">
            <div className="p-4 border-b"><h3 className="font-semibold">Панель управления</h3></div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <SettingsPanel
                selectedNode={selectedNode}
                onNodeDataChange={handleNodeDataChange}
              />
            </div>
          </aside>
        </div>
      </div>
    </ReactFlowProvider>
  );
}