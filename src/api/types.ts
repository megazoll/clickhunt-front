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

/**
 * Данные для сценария в таблице и в редакторе.
 */
export interface Scenario {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  trigger: string;
  sent: number;
  opens: number; // В процентах
  clicks: number; // В процентах
  conversion: number; // В процентах

  // НОВЫЕ ПОЛЯ ДЛЯ КОНСТРУКТОРА
  // Мы будем хранить структуру графа прямо в объекте сценария
  nodes: Node[];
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

/**
 * Данные для виджета (попапа, баннера) в таблице.
 */
export interface Widget {
  id: string;
  name: string;
  type: 'Попап' | 'Баннер';
  status: 'active' | 'inactive';
  shows: number;
  conversion: number;

  // Контент теперь - массив вариантов
  content: WidgetContentOption[];
  // Режим работы с контентом
  contentMode: 'standard' | 'ai_personalized' | 'ab_test';

  appearance: {
    backgroundColor: string;
    textColor: string;
    buttonColor: string;
  };

  // Обновленные правила показа с режимами
  displayRules: {
    targetingMode: 'manual' | 'ai_optimized';
    targetSegmentId: string | null; // Используется только в режиме manual

    triggerMode: 'manual' | 'ai_optimized';
    trigger: 'exit_intent' | 'time_on_page' | 'scroll_depth'; // Используется только в режиме manual
    triggerValue: number; // Используется только в режиме manual
  };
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