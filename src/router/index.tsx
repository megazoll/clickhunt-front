import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts
import { RootLayout } from '@/pages/_layouts/RootLayout';
import { CampaignsLayout } from '@/pages/campaigns/_layout';
import { SettingsLayout } from '@/pages/settings/_layout';
import { CustomersLayout } from '@/pages/customers/_layout';
import { PersonalizationLayout } from '@/pages/personalization/_layout';
import { TemplateEditorPage } from '@/pages/campaigns/TemplateEditorPage';
import { WidgetTypeSelectorPage } from '@/pages/personalization/WidgetTypeSelectorPage';
import { WidgetEditorPage } from '@/pages/personalization/WidgetEditorPage';
import { EventFeedPage } from '@/pages/events/EventFeedPage';

// Pages
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { AllCustomersPage } from '@/pages/customers/AllCustomersPage';
import { CustomerProfilePage } from '@/pages/customers/CustomerProfilePage';
import { SegmentsPage } from '@/pages/customers/SegmentsPage';
import { ScenariosPage } from '@/pages/campaigns/ScenariosPage';
import { ScenarioBuilderPage } from '@/pages/campaigns/ScenarioBuilderPage';
import { TemplatesPage } from '@/pages/campaigns/TemplatesPage';
import { ExecutionsPage } from '@/pages/campaigns/ExecutionsPage';
import { WidgetsPage } from '@/pages/personalization/WidgetsPage';
import { RecommendationsPage } from '@/pages/personalization/RecommendationsPage';
import { ProfilePage } from '@/pages/settings/ProfilePage';
import { TeamPage } from '@/pages/settings/TeamPage';
import { InstallationPage } from '@/pages/settings/InstallationPage';
import { ApiKeysPage } from '@/pages/settings/ApiKeysPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SignalsPage } from '@/pages/signals/SignalsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />, // Основной layout с боковой панелью и хедером
    children: [
      // Дашборд
      { index: true, element: <DashboardPage /> },
      { path: 'signals', element: <SignalsPage /> },
      // События
      { path: 'events', element: <EventFeedPage /> },

      // Клиенты (CDP) (НОВАЯ СТРУКТУРА)
      {
        path: 'customers',
        element: <CustomersLayout />,
        children: [
          // При переходе на /customers, показываем /customers/all
          { index: true, element: <Navigate to="/customers/all" replace /> },
          { path: 'all', element: <AllCustomersPage /> },
          { path: 'segments', element: <SegmentsPage /> },
          { path: ':id', element: <CustomerProfilePage /> }, // Профиль клиента теперь тоже внутри этого layout
        ],
      },

      // Кампании (НОВАЯ СТРУКТУРА)
      {
        path: 'campaigns',
        element: <CampaignsLayout />,
        children: [
          // При переходе на /campaigns, показываем /campaigns/scenarios
          { index: true, element: <Navigate to="/campaigns/scenarios" replace /> },
          { path: 'scenarios', element: <ScenariosPage /> },
          { path: 'templates', element: <TemplatesPage /> },
          { path: 'templates/:templateId', element: <TemplateEditorPage /> },
          { path: 'executions', element: <ExecutionsPage /> },
        ],
      },
      // Роут для конструктора остается на верхнем уровне, т.к. он не имеет SubNav
      { path: 'campaigns/builder/:id', element: <ScenarioBuilderPage /> },

      // Персонализация (ИСПРАВЛЕННАЯ СТРУКТУРА)
      {
        path: 'personalization',
        element: <PersonalizationLayout />,
        children: [
          { index: true, element: <Navigate to="/personalization/widgets" replace /> },
          { path: 'widgets', element: <WidgetsPage /> },
          // ▼▼▼ ИСПРАВЛЕННЫЙ РОУТИНГ ▼▼▼
          { path: 'widgets/new', element: <WidgetTypeSelectorPage /> },     // 1. Страница выбора типа
          { path: 'widgets/create', element: <WidgetEditorPage /> },     // 2. Редактор для НОВОГО виджета
          { path: 'widgets/edit/:widgetId', element: <WidgetEditorPage /> }, // 3. Редактор для СУЩЕСТВУЮЩЕГО
          { path: 'recommendations', element: <RecommendationsPage /> },
        ],
      },

      // Настройки (НОВАЯ СТРУКТУРА)
      {
        path: 'settings',
        element: <SettingsLayout />,
        children: [
          // При переходе на /settings, показываем /settings/profile
          { index: true, element: <Navigate to="/settings/profile" replace /> },
          { path: 'profile', element: <ProfilePage /> },
          { path: 'team', element: <TeamPage /> },
          // { path: 'billing', element: <BillingPage /> }, // Закомментировано, т.к. файлы не созданы
          { path: 'installation', element: <InstallationPage /> },
          // { path: 'integrations', element: <IntegrationsPage /> }, // Закомментировано
          { path: 'api-keys', element: <ApiKeysPage /> },
        ],
      },
    ],
  },
  {
    // Роут для обработки всех неопределенных путей (404)
    path: '*',
    element: <NotFoundPage />,
  },
]);