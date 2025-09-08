// src/api/types.ts

import type { Node, Edge } from 'reactflow';

/**
 * Общий тип для пагинированных ответов от API.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number; // Общее количество элементов для расчета страниц
}

// =================================================================
// 📊 Типы для раздела "Дашборд"
// =================================================================

/**
 * Данные для одной KPI-карточки.
 */
export interface KpiCardData {
  id: string;
  title: string;
  value: string;
  change: number; // Изменение в процентах (может быть отрицательным)
  period: string;
}

/**
 * Точка данных для графика "Воронка привлечения".
 */
export interface FunnelDataPoint {
  date: string; // Например, "01/08"
  newContacts: number;
  activatedUsers: number;
  conversions: number;
}

/**
 * Структура данных для таблицы самых эффективных кампаний.
 */
export interface TopCampaign {
  id: string;
  name: string;
  sent: number;
  clicks: number;
  conversion: number; // В процентах
}

/**
 * Точка данных для диаграммы активности сегментов.
 */
export interface SegmentActivity {
  name: string;
  value: number; // Количество пользователей в сегменте
}

/**
 * Тип для одного инсайта от ИИ.
 */
export interface AiInsight {
  id: string;
  type: 'growth' | 'warning' | 'opportunity';
  title: string;
  description: string;
  recommendation: string; // Что делать дальше
}

/**
 * Тип для одной обнаруженной аномалии.
 */
export interface Anomaly {
  id: string;
  metric: string; // Название метрики, например "Конверсия"
  currentValue: string;
  expectedValue: string;
  changePercent: number; // Отрицательное значение для падения
  timestamp: string; // ISO Date string
}


// =================================================================
// 👥 Типы для раздела "Клиенты (CDP)"
// =================================================================

/**
 * Предиктивные метрики для клиента.
 */
export interface CustomerPredictions {
  churnRisk: number; // Риск оттока в % (0-100)
  purchaseProbability: number; // Вероятность покупки в % (0-100)
  predictedLtv: number; // Прогнозируемая LTV в рублях
}

/**
 * Данные о клиенте в общей таблице.
 */
export interface Customer {
  id: string;
  email: string;
  name: string | null;
  segments: string[];
  ltv: number;
  status: 'Активен' | 'Отток';
  lastActivity: string; // ISO Date string

  // НОВОЕ ПОЛЕ
  predictions?: CustomerPredictions; // Опционально, чтобы не ломать старый вид
}

/**
 * Детальные данные профиля клиента.
 */
export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  firstSeen: string; // ISO Date string
  ltv: number;
  segments: string[];
  properties: { key: string; value: string }[];
  timeline: TimelineEvent[];

  // НОВОЕ ПОЛЕ
  predictions: CustomerPredictions;
}

/**
 * Событие в ленте (timeline) клиента.
 */
export interface TimelineEvent {
  type: 'purchase' | 'email_open' | 'page_view' | 'abandoned_cart';
  title: string;
  time: string; // Например, "2 дня назад"
  icon: 'ShoppingCart' | 'MailOpen' | 'Eye' | 'ArchiveX';
}

/**
 * Данные для карточки сегмента.
 */
export interface Segment {
  id: string;
  name: string;
  userCount: number;
  growth: number; // Рост в процентах
  type: 'Динамический' | 'ИИ-сегмент' | 'Статический';
}


// =================================================================
// 🚀 Типы для раздела "Кампании"
// =================================================================

// --- НОВЫЕ, ДЕТАЛИЗИРОВАННЫЕ ТИПЫ ДЛЯ КОНСТРУКТОРА СЦЕНАРИЕВ ---

// Базовый интерфейс для всех данных узла
interface BaseNodeData {
  label: string;
  type: string;
}

// Условие в блоке If/Else
export interface ConditionRule {
  id: string;
  parameter: 'segment' | 'tag' | 'property';
  operator: 'in' | 'not_in' | 'exists' | 'not_exists' | 'equals' | 'contains';
  value: string | null;
}

// Данные для узла "Условие"
export interface ConditionNodeData extends BaseNodeData {
  rules: ConditionRule[];
  logic: 'and' | 'or'; // Как объединять правила
}

// Данные для узла "Тег"
export interface TagActionData extends BaseNodeData {
  action: 'add' | 'remove';
  tagName: string;
}

// Данные для узла "Webhook"
export interface WebhookActionData extends BaseNodeData {
  url: string;
  method: 'POST' | 'GET' | 'PUT';
  body: string; // JSON в виде строки
}

// Вариант в A/B тесте
export interface AbSplitVariant {
  id: string;
  percent: number;
}

// Данные для узла "A/B Сплит"
export interface AbSplitNodeData extends BaseNodeData {
  variants: AbSplitVariant[];
}

// Данные для узла "Задержка"
export interface DelayNodeData extends BaseNodeData {
  mode: 'manual' | 'ai_optimized';
  duration: number;
  unit: 'minutes' | 'hours' | 'days';
}

// Данные для узла "Email"
export interface EmailActionData extends BaseNodeData {
  templateId: string | null;
}

// Данные для узла "ИИ-Сплит"
export interface AiSplitNodeData extends BaseNodeData {
  predictionType: 'purchase_probability' | 'churn_risk' | 'predicted_ltv';
  threshold: number;
}

// Объединяющий тип для всех возможных данных узла
export type ScenarioNodeData = BaseNodeData | ConditionNodeData | TagActionData | WebhookActionData | AbSplitNodeData | DelayNodeData | EmailActionData | AiSplitNodeData;

/**
 * Финальная, полная структура данных для Сценария.
 */
export interface Scenario {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  trigger: string;
  sent: number;
  opens: number;
  clicks: number;
  conversion: number;
  nodes: Node<ScenarioNodeData>[];
  edges: Edge[];
}

/**
 * Детальные данные для шаблона сообщения.
 */
export interface Template {
  id: string;
  name: string;
  channel: 'Email' | 'Push' | 'SMS';
  subject?: string; // Опционально, только для Email
  body: string; // HTML для Email, текст для Push/SMS
}

/**
 * Запись о выполнении одного действия в сценарии для пользователя.
 */
export interface CampaignExecution {
  id: string;
  scenarioId: string;
  scenarioName: string;
  nodeId: string; // ID узла в конструкторе
  nodeLabel: string; // Название узла, например "Отправить Email #1"
  actionType: 'email' | 'push' | 'sms' | 'tag' | 'webhook';
  status: 'sent' | 'opened' | 'clicked' | 'delivered' | 'failed' | 'completed';
  customerEmail: string; // Email клиента для глобального списка
  timestamp: string; // ISO Date string
}


// =================================================================
// ✨ Типы для раздела "Персонализация"
// =================================================================

/**
 * Вариант контента для одного виджета (для A/B тестов и ИИ-персонализации)
 */
export interface WidgetContentOption {
  id: string; // e.g., "opt_1", "opt_2"
  title: string;
  text: string;
  buttonText: string;
}

// Тип для одного варианта ответа в квизе
export interface QuizOption {
  id: string;
  text: string;
}

// Тип для ссылки в мульти-кнопочном виджете
export interface MultibuttonLink {
  id: string;
  type: 'link' | 'phone' | 'email';
  value: string;
  text: string;
}

// --- БЛОКИ КОНТЕНТА ДЛЯ ВИЗУАЛЬНОГО КОНСТРУКТОРА ---
export type ContentBlock =
  | { id: string; type: 'header'; text: string; }
  | { id: string; type: 'text'; text: string; }
  | { id: string; type: 'image'; url: string; }
  | { id: string; type: 'video'; url: string; }
  | { id: string; type: 'button'; text: string; }
  | { id: string; type: 'input'; placeholder: string; inputType: 'email' | 'text'; }

// --- ВАРИАНТ ВИДЖЕТА ДЛЯ A/B ТЕСТА ---
export interface WidgetVariant {
  id: string; // "variant_a", "variant_b"
  name: string; // "Вариант А"
  blocks: ContentBlock[]; // Массив блоков контента
}

// --- НАСТРОЙКИ ДЛЯ КОЛЕСА ФОРТУНЫ ---
export interface WheelOption {
  id: string;
  text: string; // "Скидка 10%", "Бесплатная доставка"
}

// --- НОВЫЕ, ДЕТАЛИЗИРОВАННЫЕ НАСТРОЙКИ ДЛЯ ВИДЖЕТОВ ---
export type WidgetSettings =
  | {
      type: 'callback';
      phone: string;
      workHoursEnabled: boolean;
      workHours: { start: string; end: string; }; // e.g., "09:00", "18:00"
      offHoursText: string;
    }
  | {
      type: 'chat';
      welcomeMessage: string;
      // Добавим контекстные триггеры
      contextTriggers: { id: string; pageUrl: string; message: string; }[];
    }
  | {
      type: 'lead_generator';
      timer: number;
      displayMode: 'form' | 'wheel_of_fortune';
      wheelOptions: { id: string; text: string; }[]; // "Скидка 10%", "Бесплатная доставка"
    }
  | {
      type: 'herd_effect';
      displayMode: 'real_purchases' | 'template'; // 'real_purchases' - из потока событий
      textTemplate: string;
    }
  | { type: 'customer_catcher'; managerName: string; managerPhotoUrl: string; text: string; }
  | { type: 'multibutton'; links: MultibuttonLink[]; }
  | { type: 'quiz'; question: string; options: QuizOption[]; bonus: string; }
  | { type: 'video'; videoUrl: string; }
  | { type: 'simple'; } // Простой визуальный блок
  | {
      type: 'wheel_of_fortune';
      options: WheelOption[];
      // Дополнительные настройки для внешнего вида
      colors: string[]; // Массив цветов для секторов
      winMessage: string; // Сообщение после выигрыша
    }
  | {
      type: 'visual_builder';
      variants: WidgetVariant[];
      mode: 'standard' | 'ab_test' | 'ai_optimized';
      appearance: { backgroundColor: string; textColor: string; buttonColor: string; };
    }

/**
 * Финальная, полная структура для виджета
 */
export interface Widget {
  id: string;
  name: string;
  status: 'active' | 'inactive';

  // ▼▼▼ КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: Тип и настройки объединены ▼▼▼
  settings: WidgetSettings;

  // Общие поля остаются
  shows: number;
  conversion: number;
  content: { title: string; text: string; buttonText: string; };
  appearance: { backgroundColor: string; textColor: string; buttonColor: string; };
  displayRules: { /* ... */ };
}


// =================================================================
// ⚙️ Типы для раздела "Настройки"
// =================================================================

/**
 * Данные о сайте, добавленном в систему.
 */
export interface Site {
  id: string;
  name: string;
  url: string;
  status: 'receiving_data' | 'waiting_for_data';
}

/**
 * Тип для одного события в ленте.
 */
export interface AppEvent {
  id: string;
  type: 'page_view' | 'purchase' | 'add_to_cart' | 'custom_event';
  name: string; // Человекочитаемое название, например "Посещение страницы"
  customerEmail: string;
  siteId: string;
  timestamp: string; // ISO Date string
  details: Record<string, any>; // Дополнительные данные, например { url: '/path' }
}

/**
 * Тип для одного "Умного Сигнала", обнаруженного ИИ.
 */
export interface SmartSignal {
  id: string;
  type: 'intent' | 'problem' | 'viral'; // Намерение, проблема, вирусный рост
  title: string;
  description: string;
  recommendation: string;
  relatedUserCount: number; // Сколько пользователей затронуто
  timestamp: string; // ISO Date string
}

/**
 * Тип для "Следующего лучшего действия", предложенного ИИ.
 */
export interface NextBestAction {
  actionType: 'send_email' | 'add_to_scenario' | 'show_widget' | 'no_action';
  title: string; // Заголовок, например "Отправить персональное письмо"
  description: string; // Почему ИИ рекомендует это действие
  confidence: number; // Уверенность ИИ в успехе (0-100%)
  predictedOutcome: string; // Что произойдет, например "Вероятность покупки +30%"
  actionParams: { // Параметры для выполнения действия
    templateId?: string;
    scenarioId?: string;
    widgetId?: string;
  };
}

/**
 * Тип для прогноза результатов сценария.
 */
export interface ScenarioPrediction {
  // Ключевые метрики
  estimatedReach: number; // Сколько пользователей войдет в сценарий
  estimatedConversions: number;
  estimatedRevenue: number; // В рублях

  // Побочные эффекты
  estimatedUnsubscribes: number;

  // Текстовый инсайт от ИИ
  insight: string;
}

/**
 * Тип для результата анализа темы письма.
 */
export interface SubjectAnalysis {
  score: number; // Оценка от 0 до 100
  suggestions: string[]; // Массив текстовых рекомендаций
}