import { http, HttpResponse, delay } from 'msw';
import type { Widget, Template, SubjectAnalysis } from '@/api/types';
import type { Node, Edge } from 'reactflow';
import {
  aiInsights,
  anomalies,
  kpiData,
  funnelData,
  topCampaigns,
  segmentActivity,
  customers,
  customerProfile,
  segments,
  scenarios,
  smartSignals,
  templates,
  widgets,
  sites,
  events,
  nextBestActionForCustomer,
  scenarioPrediction,
  campaignExecutionsForCustomer,
  globalCampaignExecutions
} from './db';

const API_BASE = '/api';

export const handlers = [
  // ==================== DASHBOARD ====================
  http.get(`${API_BASE}/dashboard/kpi`, async () => {
    await delay(300); // Симуляция задержки сети
    return HttpResponse.json(kpiData);
  }),

  http.get(`${API_BASE}/dashboard/funnel`, async () => {
    await delay(500);
    return HttpResponse.json(funnelData);
  }),

  http.get(`${API_BASE}/dashboard/top-campaigns`, async () => {
    await delay(400);
    return HttpResponse.json(topCampaigns);
  }),

  http.get(`${API_BASE}/dashboard/segment-activity`, async () => {
    await delay(600);
    return HttpResponse.json(segmentActivity);
  }),

  // ==================== DASHBOARD (AI) ====================
  http.get(`${API_BASE}/dashboard/ai-insights`, async () => {
    await delay(1200); // Симулируем сложный анализ
    return HttpResponse.json(aiInsights);
  }),

  http.get(`${API_BASE}/dashboard/anomalies`, async () => {
    await delay(800);
    return HttpResponse.json(anomalies);
  }),

  // ==================== CUSTOMERS ====================
  http.get(`${API_BASE}/customers`, async ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '15', 10);
    const search = url.searchParams.get('search') || '';

    let filteredCustomers = customers;
    if (search) {
        filteredCustomers = customers.filter(c => c.email.includes(search.toLowerCase()));
    }

    const paginatedCustomers = filteredCustomers.slice((page - 1) * limit, page * limit);

    await delay(500);
    return HttpResponse.json({
        data: paginatedCustomers,
        total: filteredCustomers.length
    });
  }),

  http.get(`${API_BASE}/customers/:id`, async () => {
    await delay(400);
    return HttpResponse.json(customerProfile);
  }),

  // ==================== CAMPAIGN EXECUTIONS ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ ИСТОРИИ ВЫПОЛНЕНИЙ ▼▼▼
  http.get(`${API_BASE}/customers/:id/campaign-executions`, async () => {
    // В реальном приложении здесь был бы запрос к БД по ID клиента
    await delay(700);
    return HttpResponse.json(campaignExecutionsForCustomer);
  }),

  // ==================== GLOBAL CAMPAIGN EXECUTIONS ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ ГЛОБАЛЬНОГО СПИСКА ВЫПОЛНЕНИЙ ▼▼▼
  http.get(`${API_BASE}/campaigns/executions`, async ({ request }) => {
    const url = new URL(request.url);
    const scenarioId = url.searchParams.get('scenarioId');
    const status = url.searchParams.get('status');
    // В реальном приложении здесь были бы фильтры по дате

    let filteredExecutions = globalCampaignExecutions;

    if (scenarioId) {
      filteredExecutions = filteredExecutions.filter(e => e.scenarioId === scenarioId);
    }
    if (status) {
      filteredExecutions = filteredExecutions.filter(e => e.status === status);
    }

    await delay(600);
    // Для простоты возвращаем первые 50, в реальном приложении была бы пагинация
    return HttpResponse.json({ data: filteredExecutions.slice(0, 50), total: filteredExecutions.length });
  }),

  // ==================== SEGMENTS ====================
  http.get(`${API_BASE}/segments`, async () => {
    await delay(200);
    return HttpResponse.json(segments);
  }),

  // ==================== CAMPAIGNS ====================
  http.get(`${API_BASE}/campaigns/scenarios`, async () => {
    await delay(300);
    return HttpResponse.json(scenarios);
  }),

  http.put(`${API_BASE}/campaigns/scenarios/:id`, async ({ request, params }) => {
    const { id } = params;
    const body = await request.json() as { status: 'active' | 'paused' };

    const scenarioIndex = scenarios.findIndex(s => s.id === id);
    if (scenarioIndex !== -1) {
      scenarios[scenarioIndex].status = body.status;
      return HttpResponse.json(scenarios[scenarioIndex]);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  // ==================== TEMPLATES ====================
  http.get(`${API_BASE}/campaigns/templates`, async () => {
    await delay(200);
    return HttpResponse.json(templates);
  }),

  http.get(`${API_BASE}/campaigns/templates/:templateId`, async ({ params }) => {
    const { templateId } = params;
    const template = templates.find(t => t.id === templateId);
    if (!template) return new HttpResponse(null, { status: 404 });
    await delay(300);
    return HttpResponse.json(template);
  }),

  http.put(`${API_BASE}/campaigns/templates/:templateId`, async ({ request, params }) => {
    const { templateId } = params;
    const updatedData = await request.json() as Template;
    const templateIndex = templates.findIndex(t => t.id === templateId);
    if (templateIndex === -1) {
      return new HttpResponse(null, { status: 404 });
    }
    templates[templateIndex] = { ...templates[templateIndex], ...updatedData };
    await delay(500);
    return HttpResponse.json(templates[templateIndex]);
  }),

  http.post(`${API_BASE}/campaigns/templates`, async ({ request }) => {
    const newData = await request.json() as Omit<Template, 'id'>;
    const newTemplate: Template = {
      id: `tpl_${Date.now()}`,
      ...newData
    };
    templates.push(newTemplate);
    await delay(500);
    return HttpResponse.json(newTemplate, { status: 201 });
  }),

  // ==================== PERSONALIZATION ====================
  http.get(`${API_BASE}/personalization/widgets`, async () => {
    await delay(250);
    return HttpResponse.json(widgets);
  }),

  // Получение одного виджета по ID
  http.get(`${API_BASE}/personalization/widgets/:widgetId`, async ({ params }) => {
    const { widgetId } = params;
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget) {
      return new HttpResponse(null, { status: 404 });
    }
    await delay(300);
    return HttpResponse.json(widget);
  }),

  // Обновление виджета
  http.put(`${API_BASE}/personalization/widgets/:widgetId`, async ({ request, params }) => {
    const { widgetId } = params;
    const updatedData = await request.json() as Partial<Widget>;
    const widgetIndex = widgets.findIndex(w => w.id === widgetId);
    if (widgetIndex === -1) return new HttpResponse(null, { status: 404 });

    // Глубокое слияние, чтобы не потерять вложенные поля
    widgets[widgetIndex] = {
        ...widgets[widgetIndex],
        ...updatedData,
        content: { ...widgets[widgetIndex].content, ...updatedData.content },
        appearance: { ...widgets[widgetIndex].appearance, ...updatedData.appearance },
    };
    await delay(500);
    return HttpResponse.json(widgets[widgetIndex]);
  }),

  // Создание нового виджета
  http.post(`${API_BASE}/personalization/widgets`, async ({ request }) => {
    const newData = await request.json() as Omit<Widget, 'id' | 'status' | 'shows' | 'conversion'>;
    const newWidget: Widget = {
      id: `wdg_${Date.now()}`,
      status: 'inactive',
      shows: 0,
      conversion: 0,
      ...newData,
    };
    widgets.push(newWidget);
    await delay(500);
    return HttpResponse.json(newWidget, { status: 201 });
  }),

  // ==================== SETTINGS ====================
  http.get(`${API_BASE}/settings/sites`, async () => {
    await delay(150);
    return HttpResponse.json(sites);
  }),

  // ==================== AI ASSISTANT ====================
  http.post(`${API_BASE}/ai/generate-template`, async ({ request }) => {
    const { prompt, channel } = await request.json() as { prompt: string, channel: string };

    // Симулируем "думающий" AI
    await delay(1500);

    // В реальном приложении здесь был бы запрос к OpenAI, Gemini и т.д.
    // Мы вернем заранее заготовленный ответ на основе канала.
    if (channel === 'Email') {
      return HttpResponse.json({
        subject: `Специальное предложение для вас!`,
        body: `<h1>Здравствуйте!</h1><p>Мы заметили ваш интерес и подготовили нечто особенное. ${prompt}.</p><p>С наилучшими пожеланиями,<br>Команда ClickHunt</p>`,
      });
    }

    return HttpResponse.json({
        subject: null,
        body: `Здравствуйте! Мы подготовили для вас специальное предложение. ${prompt}. Воспользуйтесь им прямо сейчас!`,
    });
  }),

  // ==================== EVENTS ====================
  http.get(`${API_BASE}/events`, async ({ request }) => {
    const url = new URL(request.url);
    const type = url.searchParams.get('type');
    const siteId = url.searchParams.get('siteId');

    let filteredEvents = events;

    if (type) {
      filteredEvents = filteredEvents.filter(e => e.type === type);
    }
    if (siteId) {
      filteredEvents = filteredEvents.filter(e => e.siteId === siteId);
    }

    // Сортируем по дате, самые новые сверху
    filteredEvents.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    await delay(500);
    return HttpResponse.json({ data: filteredEvents.slice(0, 50), total: filteredEvents.length });
  }),

  // ==================== SIGNALS ====================
  http.get(`${API_BASE}/signals`, async () => {
    await delay(1500); // Симулируем сложный анализ
    return HttpResponse.json(smartSignals);
  }),

  // ==================== NEXT BEST ACTION ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ NEXT BEST ACTION ▼▼▼
  http.get(`${API_BASE}/customers/:id/next-best-action`, async () => {
    // В реальном приложении здесь была бы сложная логика,
    // анализирующая ID клиента и его текущее состояние.
    // Мы просто вернем заранее заготовленный мок.
    await delay(1200); // Симулируем сложный анализ
    return HttpResponse.json(nextBestActionForCustomer);
  }),

  // ==================== SCENARIO PREDICTION ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ ПРОГНОЗА СЦЕНАРИЯ ▼▼▼
  http.post(`${API_BASE}/campaigns/scenarios/predict`, async ({ request }) => {
    const { nodes } = await request.json() as { nodes: Node[], edges: Edge[] };

    // В реальном приложении здесь будет сложная логика,
    // анализирующая структуру графа и симулирующая прохождение аудитории.
    // Мы просто вернем заранее заготовленный мок, если в сценарии есть хотя бы 2 узла.

    if (nodes.length < 2) {
      return new HttpResponse(null, { status: 400, statusText: 'Слишком простой сценарий для прогноза' });
    }

    await delay(2500); // Симулируем очень сложный анализ
    return HttpResponse.json(scenarioPrediction);
  }),

  // ==================== NLP ASSISTANT ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ NLP АССИСТЕНТА ▼▼▼
  http.post(`${API_BASE}/nlp/query`, async ({ request }) => {
    const { prompt } = await request.json() as { prompt: string };

    // В реальном приложении здесь будет сложная логика:
    // 1. Определить намерение (поиск, создание, аналитика).
    // 2. Извлечь сущности (сегмент "VIP", период "вчера").
    // 3. Сформировать запрос к БД или другому API.
    // 4. Вернуть результат в структурированном виде.

    await delay(1500);

    // Мокируем простой ответ
    if (prompt.includes("клиентов")) {
      return HttpResponse.json({
        type: 'redirect',
        payload: {
          path: '/customers/all',
          message: `Я нашел VIP клиентов из Москвы. Перенаправляю вас...`
        }
      });
    }

    return HttpResponse.json({
      type: 'answer',
      payload: {
        message: `Результат по вашему запросу "${prompt}": 42`
      }
    });
  }),

  // ==================== SUBJECT LINE ANALYSIS ====================
  // ▼▼▼ НОВЫЙ ОБРАБОТЧИК ДЛЯ АНАЛИЗА ТЕМЫ ▼▼▼
  http.post(`${API_BASE}/ai/analyze-subject`, async ({ request }) => {
    const { subject } = await request.json() as { subject: string };

    // В реальном приложении здесь будет сложная логика анализа
    // (длина, стоп-слова, наличие цифр, персонализации, срочности и т.д.)
    // Мы симулируем ее.
    await delay(800);

    let score = 50;
    const suggestions: string[] = [];

    if (subject.length < 10 || subject.length > 60) {
      suggestions.push('Оптимальная длина темы - от 20 до 50 символов.');
      score -= 15;
    } else {
      score += 10;
    }

    if (/\d/.test(subject)) { // есть цифры
      suggestions.push('Отлично! Использование цифр (например, скидки или количества) привлекает внимание.');
      score += 15;
    } else {
      suggestions.push('Попробуйте добавить цифры (например, "скидка 20%"), чтобы повысить открываемость.');
    }

    if (/{{.*}}/.test(subject)) { // есть переменные персонализации
      suggestions.push('Супер! Персонализация значительно повышает вовлеченность.');
      score += 20;
    } else {
        suggestions.push('Добавьте персонализацию (например, {{ contact.name }}), чтобы обратиться к клиенту лично.');
    }

    if (['скидка', 'распродажа', 'бесплатно'].some(word => subject.toLowerCase().includes(word))) {
      suggestions.push('Внимание: слова вроде "скидка" могут повысить риск попадания в спам. Используйте их осторожно.');
      score -= 10;
    }

    const analysis: SubjectAnalysis = {
      score: Math.max(0, Math.min(100, score)),
      suggestions,
    };

    return HttpResponse.json(analysis);
  }),
];