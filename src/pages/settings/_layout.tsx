import { Outlet } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { SubNav } from '@/components/shared/SubNav';

const settingsNavItems = [
  { href: '/settings/profile', label: 'Профиль' },
  { href: '/settings/team', label: 'Команда' },
  { href: '/settings/billing', label: 'Биллинг' },
  { href: '/settings/installation', label: 'Сайты и установка' },
  { href: '/settings/integrations', label: 'Интеграции' },
  { href: '/settings/api-keys', label: 'API Ключи' },
];

export function SettingsLayout() {
  return (
    <>
      <PageHeader title="Настройки" description="Управляйте вашим аккаунтом и глобальными параметрами." />
      <SubNav navItems={settingsNavItems} />
      <main className="mt-6">
        <Outlet />
      </main>
    </>
  );
}