import type {
  AiInsight,
  Anomaly,
  AppEvent,
  CampaignExecution,
  Customer,
  CustomerProfile,
  FunnelDataPoint,
  KpiCardData,
  NextBestAction,
  Scenario,
  ScenarioNodeData,
  ScenarioPrediction,
  Segment,
  SegmentActivity,
  Site,
  SmartSignal,
  Template,
  TopCampaign,
  Widget,
  ConditionRule,
  AbSplitVariant
} from '@/api/types';
import type { Node, Edge } from 'reactflow';

// =================================================================
// 📊 ДАННЫЕ ДЛЯ ДАШБОРДА
// =================================================================

export const kpiData: KpiCardData[] = [
  { id: '1', title: 'Доход от кампаний', value: '₽145,830', change: 12.5, period: 'за 30 дней' },
  { id: '2', title: 'Новые контакты', value: '3,248', change: 8.2, period: 'за 30 дней' },
  { id: '3', title: 'Коэффициент конверсии', value: '4.72%', change: -1.1, period: 'за 30 дней' },
  { id: '4', title: 'Активные кампании', value: '12', change: 0, period: 'всего' },
];

export const funnelData: FunnelDataPoint[] = [
    { date: '01/08', newContacts: 120, activatedUsers: 80, conversions: 40 },
    { date: '02/08', newContacts: 150, activatedUsers: 95, conversions: 55 },
    { date: '03/08', newContacts: 135, activatedUsers: 90, conversions: 50 },
    { date: '04/08', newContacts: 160, activatedUsers: 110, conversions: 65 },
    { date: '05/08', newContacts: 155, activatedUsers: 105, conversions: 60 },
    { date: '06/08', newContacts: 180, activatedUsers: 120, conversions: 75 },
    { date: '07/08', newContacts: 210, activatedUsers: 150, conversions: 90 },
];

export const topCampaigns: TopCampaign[] = [
    { id: 'c1', name: 'Брошенная корзина (Высокий чек)', sent: 8900, clicks: 2500, conversion: 15.4 },
    { id: 'c2', name: 'Приветственная серия для новичков', sent: 15200, clicks: 3500, conversion: 12.1 },
    { id: 'c3', name: 'Реактивация "спящих"', sent: 4500, clicks: 500, conversion: 4.2 },
    { id: 'c4', name: 'Скидка 15% на вторую покупку', sent: 6200, clicks: 1200, conversion: 8.9 },
];

export const segmentActivity: SegmentActivity[] = [
  { name: 'VIP Клиенты', value: 1250 },
  { name: 'Новички', value: 8430 },
  { name: 'Вероятен отток', value: 450 },
  { name: 'Лояльные', value: 4500 },
  { name: 'Недавние покупки', value: 2300 },
];

// =================================================================
// 🤖 НОВЫЕ ДАННЫЕ ДЛЯ ИИ-ФИШЕК НА ДАШБОРДЕ
// =================================================================

export const aiInsights: AiInsight[] = [
  {
    id: 'ins_1',
    type: 'growth',
    title: 'Рост дохода от кампании "Брошенная корзина"',
    description: 'За последние 7 дней доход от этой кампании вырос на 35% по сравнению с предыдущим периодом. Основной вклад внес сегмент "Новички".',
    recommendation: 'Рекомендуем создать похожую кампанию для сегмента "Давно не покупали", предложив им специальную скидку.'
  },
  {
    id: 'ins_2',
    type: 'opportunity',
    title: 'Найдена возможность для сегментации',
    description: 'Анализ показал, что пользователи, посетившие страницу "Контакты" более 2 раз, с вероятностью 80% готовы к покупке, но не решаются.',
    recommendation: 'Создайте динамический сегмент "Горячие лиды" с этим условием и настройте на них сценарий с предложением помощи менеджера.'
  }
];

export const anomalies: Anomaly[] = [
  {
    id: 'anom_1',
    metric: 'Коэффициент конверсии (Email)',
    currentValue: '0.5%',
    expectedValue: '~4.5%',
    changePercent: -88,
    timestamp: new Date().toISOString()
  }
];

// =================================================================
// 👥 ДАННЫЕ ДЛЯ КЛИЕНТОВ (CDP)
// =================================================================

export const customers: Customer[] = Array.from({ length: 150 }, (_, i) => ({
  id: `cust_${i + 1}`,
  email: `customer${i + 1}@example.com`,
  name: `Иван Иванов ${i + 1}`,
  segments: i % 5 === 0 ? ['VIP', 'Активные'] : ['Новички'],
  ltv: Math.floor(Math.random() * 50000),
  status: i % 10 === 0 ? 'Отток' : 'Активен',
  lastActivity: new Date(Date.now() - Math.random() * 1e10).toISOString(),
  // ДОБАВЛЯЕМ ПРЕДСКАЗАНИЯ
  predictions: {
    churnRisk: Math.floor(Math.random() * 100),
    purchaseProbability: Math.floor(Math.random() * 100),
    predictedLtv: Math.floor(Math.random() * 50000) + 50000,
  }
}));

export const customerProfile: CustomerProfile = {
  id: 'cust_1',
  name: 'Анастасия Петрова',
  email: 'a.petrova@company.com',
  avatarUrl: `https://i.pravatar.cc/150?u=a.petrova@company.com`,
  firstSeen: '2024-05-10T10:00:00Z',
  ltv: 78500,
  segments: ['VIP', 'Лояльные', 'ИИ-сегмент: Вероятен отток'],
  properties: [
    { key: "Город", value: "Москва" },
    { key: "Total Spent", value: "₽78,500" },
    { key: "Last Order Date", value: "2025-08-25" },
  ],
  timeline: [
    { type: 'purchase', title: 'Покупка на ₽12,500', time: '2 дня назад', icon: 'ShoppingCart' },
    { type: 'email_open', title: 'Открыл письмо "Скидки на новую коллекцию"', time: '3 дня назад', icon: 'MailOpen' },
    { type: 'page_view', title: 'Посетил страницу "Контакты"', time: '3 дня назад', icon: 'Eye' },
    { type: 'abandoned_cart', title: 'Бросил корзину с 2 товарами', time: '7 дней назад', icon: 'ArchiveX' },
  ],
  // ДОБАВЛЯЕМ ПРЕДСКАЗАНИЯ
  predictions: {
    churnRisk: 85,
    purchaseProbability: 15,
    predictedLtv: 82000,
  }
};

export const segments: Segment[] = [
    { id: 'seg_1', name: 'VIP Клиенты', userCount: 1250, growth: 5.2, type: 'Динамический' },
    { id: 'seg_2', name: 'Новички (последние 30 дней)', userCount: 8430, growth: 15.1, type: 'Динамический' },
    // НОВЫЕ ПРЕДИКТИВНЫЕ СЕГМЕНТЫ
    { id: 'seg_ai_1', name: 'ИИ: Высокая вероятность покупки', userCount: 780, growth: 25.0, type: 'ИИ-сегмент' },
    { id: 'seg_ai_2', name: 'ИИ: Риск оттока', userCount: 450, growth: -2.0, type: 'ИИ-сегмент' },
    { id: 'seg_3', name: 'ИИ: Вероятен отток', userCount: 450, growth: -2.0, type: 'ИИ-сегмент' },
    { id: 'seg_4', name: 'Лояльные (больше 5 покупок)', userCount: 4500, growth: 3.5, type: 'Динамический' },
];

// =================================================================
// 🚀 ДАННЫЕ ДЛЯ КАМПАНИЙ
// =================================================================

// ▼▼▼ СЦЕНАРИЙ 1: Реактивация с комплексным условием ▼▼▼
const reactivationNodes: Node<ScenarioNodeData>[] = [
  { id: 'trigger-ai', type: 'trigger', position: { x: 400, y: 50 }, data: { type: 'segment_entry', label: 'Вошел в сегмент "Риск оттока"' } },
  {
    id: 'condition-1',
    type: 'logic',
    position: { x: 400, y: 200 },
    data: {
      type: 'condition',
      label: 'Условие: VIP и из Москвы',
      logic: 'and',
      rules: [
        { id: 'r1', parameter: 'segment', operator: 'in', value: 'seg_1' }, // VIP
        { id: 'r2', parameter: 'property', operator: 'equals', value: 'Москва' }
      ]
    }
  },
  { id: 'action-yes', type: 'action', position: { x: 200, y: 350 }, data: { type: 'webhook', label: 'Уведомить менеджера в Slack', url: 'https://hooks.slack.com/...', method: 'POST', body: '{ "text": "Клиент {{ contact.name }} под риском!" }' } },
  { id: 'action-no', type: 'action', position: { x: 600, y: 350 }, data: { type: 'email', label: 'Email со скидкой 25%', templateId: 'tpl_1' } },
];
const reactivationEdges: Edge[] = [
  { id: 'e1', source: 'trigger-ai', target: 'condition-1', animated: true },
  { id: 'e2', source: 'condition-1', target: 'action-yes', sourceHandle: 'yes', label: 'Да' },
  { id: 'e3', source: 'condition-1', target: 'action-no', sourceHandle: 'no', label: 'Нет' },
];

export const scenarios: Scenario[] = [
    {
      id: 'sc_1',
      name: 'Приветственная серия (Простой)',
      status: 'active',
      trigger: 'Регистрация',
      sent: 15200, opens: 45, clicks: 12, conversion: 3.1,
      nodes: [{ id: '1', type: 'trigger', position: { x: 100, y: 100 }, data: { type: 'registration', label: 'Регистрация' } }],
      edges: []
    },
    {
      id: 'sc_2',
      name: 'Брошенная корзина',
      status: 'active',
      trigger: 'Бросил корзину',
      sent: 8900, opens: 65, clicks: 25, conversion: 8.5,
      nodes: [
        { id: 'trigger-1', type: 'trigger', position: { x: 400, y: 50 }, data: { type: 'abandoned_cart', label: 'Бросил корзину' } },
        { id: 'delay-1', type: 'logic', position: { x: 400, y: 200 }, data: { type: 'delay', label: 'Задержка 1 час', mode: 'manual', duration: 1, unit: 'hours' } },
        { id: 'action-1', type: 'action', position: { x: 400, y: 350 }, data: { type: 'email', label: 'Отправить Email #1', templateId: 'tpl_2' } },
        { id: 'delay-2', type: 'logic', position: { x: 400, y: 500 }, data: { type: 'delay', label: 'Задержка 23 часа (AI)', mode: 'ai_optimized', duration: 23, unit: 'hours' } },
        { id: 'action-2', type: 'action', position: { x: 400, y: 650 }, data: { type: 'push', label: 'Отправить Push' } },
      ],
      edges: [
        { id: 'e-t1-d1', source: 'trigger-1', target: 'delay-1', animated: true },
        { id: 'e-d1-a1', source: 'delay-1', target: 'action-1', animated: true },
        { id: 'e-a1-d2', source: 'action-1', target: 'delay-2', animated: true },
        { id: 'e-d2-a2', source: 'delay-2', target: 'action-2', animated: true },
      ]
    },
    {
      id: 'sc_3',
      name: 'Реактивация "спящих" (ИИ)',
      status: 'paused',
      trigger: 'Сегмент: Риск оттока',
      sent: 4500, opens: 21, clicks: 5, conversion: 1.2,
      nodes: reactivationNodes,
      edges: reactivationEdges
    },
  ];

  // =================================================================
  // 📊 ДАННЫЕ ДЛЯ ИСТОРИИ ВЫПОЛНЕНИЙ КАМПАНИЙ
  // =================================================================

  export const campaignExecutionsForCustomer: CampaignExecution[] = [
    {
      id: 'exec_1',
      scenarioId: 'sc_2',
      scenarioName: 'Брошенная корзина',
      nodeId: 'action-2',
      nodeLabel: 'Отправить Push',
      actionType: 'push',
      status: 'delivered',
      customerEmail: 'customer1@example.com',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 день назад
    },
    {
      id: 'exec_2',
      scenarioId: 'sc_2',
      scenarioName: 'Брошенная корзина',
      nodeId: 'action-1',
      nodeLabel: 'Отправить Email #1',
      actionType: 'email',
      status: 'sent',
      customerEmail: 'customer1@example.com',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 дня назад
    },
    {
      id: 'exec_3',
      scenarioId: 'sc_1',
      scenarioName: 'Приветственная серия (Простой)',
      nodeId: 'action-welcome',
      nodeLabel: 'Отправить Email "Добро пожаловать!"',
      actionType: 'email',
      status: 'clicked',
      customerEmail: 'customer1@example.com',
      timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 дней назад
    },
    {
      id: 'exec_4',
      scenarioId: 'sc_1',
      scenarioName: 'Приветственная серия (Простой)',
      nodeId: 'action-welcome',
      nodeLabel: 'Отправить Email "Добро пожаловать!"',
      actionType: 'email',
      status: 'opened',
      customerEmail: 'customer1@example.com',
      timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000 - 5000).toISOString(),
    },
  ];

  // =================================================================
  // 📊 ДАННЫЕ ДЛЯ ГЛОБАЛЬНОГО СПИСКА ВЫПОЛНЕНИЙ КАМПАНИЙ
  // =================================================================

  export const globalCampaignExecutions: CampaignExecution[] = Array.from({ length: 200 }, (_, i) => {
    const scenario = scenarios[i % scenarios.length];
    const node = scenario.nodes[i % scenario.nodes.length];
    const statuses: CampaignExecution['status'][] = ['sent', 'delivered', 'opened', 'clicked', 'failed', 'completed'];

    return {
      id: `g_exec_${i}`,
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      nodeId: node.id,
      nodeLabel: node.data.label,
      actionType: (node.data.type as any) || 'email',
      status: statuses[i % statuses.length],
      customerEmail: `customer${(i % 50) + 1}@example.com`,
      timestamp: new Date(Date.now() - i * 3 * 60 * 60 * 1000).toISOString(), // Каждые 3 часа в прошлом
    }
  });

  // =================================================================
  // 🎯 ДАННЫЕ ДЛЯ NEXT BEST ACTION
  // =================================================================
  
  export const nextBestActionForCustomer: NextBestAction = {
    actionType: 'add_to_scenario',
    title: 'Добавить в сценарий "Реактивация"',
    description: 'Клиент не был активен 25 дней и попадает в сегмент риска оттока. Своевременное предложение может удержать его.',
    confidence: 75,
    predictedOutcome: 'Вероятность удержания: ~45%',
    actionParams: {
      scenarioId: 'sc_3',
    },
  };
  
  // =================================================================
  // 🎯 ДАННЫЕ ДЛЯ ПРОГНОЗА СЦЕНАРИЯ
  // =================================================================
  
  export const scenarioPrediction: ScenarioPrediction = {
    estimatedReach: 8900,
    estimatedConversions: 756,
    estimatedRevenue: 1324000,
    estimatedUnsubscribes: 133,
    insight: 'Прогноз показывает высокую эффективность, но обратите внимание на потенциальный уровень отписок. Рекомендуем добавить A/B тест для темы письма, чтобы снизить негативную реакцию.',
  };

// =================================================================
// 📧 ДАННЫЕ ДЛЯ ШАБЛОНОВ
// =================================================================

export const templates: Template[] = [
  {
    id: 'tpl_1',
    name: "Приветственное письмо",
    channel: "Email",
    subject: "Добро пожаловать в ClickHunt!",
    body: `<h1>Добро пожаловать, {{ contact.name }}!</h1><p>Спасибо за регистрацию. Мы рады видеть вас здесь.</p><a href="#">Перейти в личный кабинет</a>`
  },
  {
    id: 'tpl_2',
    name: "Промо-акция",
    channel: "Push",
    body: `🔥 Скидки до 50%! Только сегодня, не пропустите!`
  },
  {
    id: 'tpl_3',
    name: "Подтверждение заказа",
    channel: "SMS",
    body: `Ваш заказ #{{ order.id }} принят и будет доставлен в течение 3 дней.`
  },
  {
    id: 'wdg_9',
    name: 'Генератор клиентов - Колесо Фортуны',
    status: 'active',
    shows: 45000,
    conversion: 18.5,
    settings: {
      type: 'lead_generator',
      timer: 0, // Таймер не нужен для колеса
      displayMode: 'wheel_of_fortune',
      wheelOptions: [
        { id: 'wo_1', text: 'Скидка 10%' },
        { id: 'wo_2', text: 'Бесплатная доставка' },
        { id: 'wo_3', text: 'Попробуйте еще раз' },
        { id: 'wo_4', text: 'Скидка 15%' },
        { id: 'wo_5', text: 'Подарок к заказу' },
        { id: 'wo_6', text: 'Попробуйте еще раз' },
      ]
    },
    content: {
      title: 'Испытайте вашу удачу!',
      text: 'Введите ваш email, чтобы крутить колесо и выиграть гарантированный приз!',
      buttonText: 'Крутить колесо'
    },
    appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#f59e0b' },
    displayRules: {
      targetingMode: 'manual',
      targetSegmentId: null,
      triggerMode: 'manual',
      trigger: 'exit_intent',
      triggerValue: 0
    }
  },
  {
    id: 'wdg_10',
    name: 'Промо-баннер "Новая коллекция" (Визуальный конструктор)',
    status: 'active',
    shows: 120000,
    conversion: 9.5,
    settings: {
        type: 'visual_builder',
        mode: 'ab_test',
        appearance: { backgroundColor: '#ffffff', textColor: '#1f2937', buttonColor: '#3b82f6' },
        variants: [
            {
                id: 'variant_a',
                name: 'Вариант А - Изображение сверху',
                blocks: [
                    { id: 'b1', type: 'image', url: 'https://via.placeholder.com/400x200.png?text=New+Collection' },
                    { id: 'b2', type: 'header', text: 'Встречайте новую коллекцию!' },
                    { id: 'b3', type: 'text', text: 'Самые свежие тренды уже ждут вас на нашем сайте.' },
                    { id: 'b4', type: 'button', text: 'Смотреть коллекцию' },
                ]
            },
            {
                id: 'variant_b',
                name: 'Вариант Б - Видео',
                blocks: [
                    { id: 'b5', type: 'video', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
                    { id: 'b6', type: 'header', text: 'Посмотрите нашу новую коллекцию!' },
                    { id: 'b7', type: 'text', text: 'Видео-презентация лучших моделей сезона.' },
                    { id: 'b8', type: 'input', placeholder: 'Ваш email для получения скидки', inputType: 'email' },
                    { id: 'b9', type: 'button', text: 'Получить скидку 15%' },
                ]
            }
        ]
    },
    displayRules: { /* ... */ } as any,
  },
  {
    id: 'wdg_12',
    name: 'Лид-магнит "Бесплатный чек-лист" (Визуальный конструктор)',
    status: 'active',
    shows: 85000,
    conversion: 12.3,
    settings: {
        type: 'visual_builder',
        mode: 'ai_optimized',
        appearance: { backgroundColor: '#fef3c7', textColor: '#92400e', buttonColor: '#dc2626' },
        variants: [
            {
                id: 'variant_main',
                name: 'Основной вариант',
                blocks: [
                    { id: 'c1', type: 'header', text: 'Бесплатный чек-лист:' },
                    { id: 'c2', type: 'header', text: 'Как увеличить продажи на 200%' },
                    { id: 'c3', type: 'text', text: 'Получите пошаговый план с проверенными стратегиями и примерами из практики.' },
                    { id: 'c4', type: 'image', url: 'https://via.placeholder.com/300x200.png?text=Checklist' },
                    { id: 'c5', type: 'input', placeholder: 'Ваш email', inputType: 'email' },
                    { id: 'c6', type: 'button', text: 'Скачать чек-лист бесплатно' },
                ]
            }
        ]
    },
    displayRules: { /* ... */ } as any,
  },
  {
    id: 'wdg_11',
    name: 'Колесо Фортуны (Exit Intent)',
    status: 'active',
    shows: 32000,
    conversion: 22.1, // Геймификация работает!
    settings: {
        type: 'wheel_of_fortune',
        options: [
            { id: 'wo_1', text: 'Скидка 10%' },
            { id: 'wo_2', text: 'Бесплатная доставка' },
            { id: 'wo_3', text: 'Попробуйте еще раз' },
            { id: 'wo_4', text: 'Скидка 15%' },
            { id: 'wo_5', text: 'Подарок к заказу' },
            { id: 'wo_6', text: 'Попробуйте еще раз' },
        ],
        colors: ['#6366f1', '#818cf8', '#a5b4fc', '#6366f1', '#818cf8', '#a5b4fc'],
        winMessage: 'Поздравляем! Ваш приз: {{prize}}. Промокод отправлен на вашу почту.'
    },
    content: {
      title: 'Испытайте вашу удачу!',
      text: 'Введите ваш email, чтобы крутить колесо и выиграть гарантированный приз!',
      buttonText: 'Крутить колесо'
    },
    displayRules: { /* ... */ } as any,
  },
];

// =================================================================
// ✨ ДАННЫЕ ДЛЯ ПЕРСОНАЛИЗАЦИИ
// =================================================================

export const widgets: Widget[] = [
    {
      id: 'wdg_1',
      name: 'Обратный звонок (Шапка)',
      status: 'active',
      shows: 25800,
      conversion: 7.8,
      settings: {
        type: 'callback',
        phone: '+7 (800) 555-35-35',
        workHoursEnabled: true,
        workHours: { start: '09:00', end: '18:00' },
        offHoursText: 'Мы получили вашу заявку и перезвоним вам завтра утром!'
      },
      content: {
        title: 'Не нашли, что искали?',
        text: 'Оставьте номер, и наш менеджер перезвонит вам в течение 26 секунд!',
        buttonText: 'Жду звонка!'
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#4f46e5' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: 'seg_2',
        triggerMode: 'manual',
        trigger: 'exit_intent',
        triggerValue: 0
      }
    },
    {
      id: 'wdg_2',
      name: 'Квиз на подбор тура',
      status: 'active',
      shows: 18400,
      conversion: 12.5,
      settings: {
        type: 'quiz',
        question: 'Куда вы хотите отправиться в отпуск?',
        options: [
          {id: '1', text: 'На море'},
          {id: '2', text: 'В горы'},
          {id: '3', text: 'Экскурсионный тур'}
        ],
        bonus: 'Скидка 5000₽ на любой тур'
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#f3f4f6', textColor: '#111827', buttonColor: '#10b981' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: null,
        triggerMode: 'manual',
        trigger: 'time_on_page',
        triggerValue: 15
      }
    },
    {
      id: 'wdg_3',
      name: 'Онлайн-чат с менеджером',
      status: 'active',
      shows: 32000,
      conversion: 5.2,
      settings: {
        type: 'chat',
        welcomeMessage: 'Здравствуйте! Я менеджер Анна. Чем могу помочь?',
        contextTriggers: [
          { id: 'ct1', pageUrl: '/pricing', message: 'Интересуетесь тарифами? Я помогу выбрать оптимальный план!' },
          { id: 'ct2', pageUrl: '/contact', message: 'Нужна помощь с контактами? Я отвечу на все вопросы!' }
        ]
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#059669' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: 'seg_1',
        triggerMode: 'manual',
        trigger: 'time_on_page',
        triggerValue: 30
      }
    },
    {
      id: 'wdg_4',
      name: 'Генератор лидов с таймером',
      status: 'active',
      shows: 15600,
      conversion: 9.8,
      settings: {
        type: 'lead_generator',
        timer: 5,
        displayMode: 'form',
        wheelOptions: [
          { id: 'wo_1', text: 'Скидка 10%' },
          { id: 'wo_2', text: 'Бесплатная доставка' }
        ]
      },
      content: {
        title: 'Только для вас!',
        text: 'Получите эксклюзивное предложение, которое скоро закончится!',
        buttonText: 'Получить предложение'
      },
      appearance: { backgroundColor: '#fef3c7', textColor: '#92400e', buttonColor: '#dc2626' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: null,
        triggerMode: 'manual',
        trigger: 'exit_intent',
        triggerValue: 0
      }
    },
    {
      id: 'wdg_5',
      name: 'Социальное доказательство',
      status: 'active',
      shows: 45000,
      conversion: 3.7,
      settings: {
        type: 'herd_effect',
        displayMode: 'template',
        textTemplate: '{{name}} из {{city}} только что купил(а) товар'
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#374151', buttonColor: '#6b7280' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: null,
        triggerMode: 'manual',
        trigger: 'scroll_depth',
        triggerValue: 25
      }
    },
    {
      id: 'wdg_6',
      name: 'Менеджер "Александра"',
      status: 'active',
      shows: 8900,
      conversion: 15.3,
      settings: {
        type: 'customer_catcher',
        managerName: 'Александра',
        managerPhotoUrl: 'https://i.pravatar.cc/150?u=alexandra',
        text: 'Вижу, вы интересуетесь нашими услугами. Могу я чем-то помочь?'
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#4f46e5' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: 'seg_1',
        triggerMode: 'manual',
        trigger: 'time_on_page',
        triggerValue: 45
      }
    },
    {
      id: 'wdg_7',
      name: 'Мульти-кнопки (Контакты)',
      status: 'active',
      shows: 22100,
      conversion: 4.1,
      settings: {
        type: 'multibutton',
        links: [
          {id: 'l1', type: 'phone', value: '+78005553535', text: 'Позвонить нам'},
          {id: 'l2', type: 'email', value: 'info@company.com', text: 'Написать email'},
          {id: 'l3', type: 'link', value: 'https://wa.me/78005553535', text: 'WhatsApp'}
        ]
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#059669' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: null,
        triggerMode: 'manual',
        trigger: 'scroll_depth',
        triggerValue: 75
      }
    },
    {
      id: 'wdg_8',
      name: 'Видео-презентация',
      status: 'active',
      shows: 12800,
      conversion: 6.9,
      settings: {
        type: 'video',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      },
      content: {
        title: '',
        text: '',
        buttonText: ''
      },
      appearance: { backgroundColor: '#ffffff', textColor: '#111827', buttonColor: '#4f46e5' },
      displayRules: {
        targetingMode: 'manual',
        targetSegmentId: null,
        triggerMode: 'manual',
        trigger: 'time_on_page',
        triggerValue: 60
      }
    },
];

// =================================================================
// ⚙️ ДАННЫЕ ДЛЯ НАСТРОЕК
// =================================================================

export const sites: Site[] = [
    { id: 'site_1', name: 'Основной интернет-магазин', url: 'https://my-shop.com', status: 'receiving_data' },
    { id: 'site_2', name: 'Лендинг "Новая коллекция"', url: 'https://promo.my-shop.com', status: 'waiting_for_data' },
];

// =================================================================
// 📊 ДАННЫЕ ДЛЯ СОБЫТИЙ
// =================================================================

export const events: AppEvent[] = Array.from({ length: 200 }, (_, i) => {
  const types: AppEvent['type'][] = ['page_view', 'purchase', 'add_to_cart', 'custom_event'];
  const type = types[i % 4];
  const names = {
    page_view: 'Посещение страницы',
    purchase: 'Покупка',
    add_to_cart: 'Добавление в корзину',
    custom_event: 'Заказ обратного звонка'
  };

  return {
    id: `evt_${i + 1}`,
    type: type,
    name: names[type],
    customerEmail: `customer${(i % 20) + 1}@example.com`,
    siteId: i % 2 === 0 ? 'site_1' : 'site_2',
    timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    details: type === 'page_view' ? { url: '/products/shoes' } : { amount: (i+1)*100 }
  };
});

// =================================================================
// 🔔 ДАННЫЕ ДЛЯ УМНЫХ СИГНАЛОВ
// =================================================================

export const smartSignals: SmartSignal[] = [
  {
    id: 'sig_1',
    type: 'intent',
    title: 'Намерение купить: высокий чек',
    description: 'Мы обнаружили 15 пользователей из сегмента "VIP", которые за последние 3 часа добавили в корзину товары на сумму более 10,000₽, но не завершили покупку.',
    recommendation: 'Создайте временный сегмент из этих пользователей и отправьте им email с предложением помощи персонального менеджера, чтобы подтолкнуть к покупке.',
    relatedUserCount: 15,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 часа назад
  },
  {
    id: 'sig_2',
    type: 'problem',
    title: 'Проблема на сайте: ошибки в чекауте',
    description: 'Количество событий "Ошибка 404" на странице /checkout выросло на 520% за последний час. Затронуто 52 пользователя.',
    recommendation: 'Немедленно проверьте работоспособность страницы оформления заказа, чтобы избежать потерь дохода. Просмотрите затронутых пользователей.',
    relatedUserCount: 52,
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 минут назад
  },
  {
    id: 'sig_3',
    type: 'viral',
    title: 'Вирусный контент: статья "Тренды 2025"',
    description: 'Событие "Поделиться статьей" для вашей новой записи в блоге сработало 48 раз за последние 2 часа, что является значительной аномалией.',
    recommendation: 'Срочно продвигайте эту статью в социальных сетях и email-рассылке, чтобы усилить вирусный эффект и привлечь новый трафик.',
    relatedUserCount: 48,
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 час назад
  },
];