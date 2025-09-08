import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { SubNav } from '@/components/shared/SubNav';
import { Button } from '@/components/ui/button';

const campaignNavItems = [
  { href: '/campaigns/scenarios', label: 'Сценарии' },
  { href: '/campaigns/templates', label: 'Шаблоны' },
  { href: '/campaigns/executions', label: 'Выполнения' },
];

export function CampaignsLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Показываем кнопку "Создать" в зависимости от текущей страницы
  const renderHeaderButton = () => {
    if (location.pathname.includes('scenarios')) {
      return <Button onClick={() => navigate('/campaigns/builder/new')}>+ Создать сценарий</Button>;
    }
    if (location.pathname.includes('templates')) {
      return <Button onClick={() => navigate('/campaigns/templates/new')}>+ Создать шаблон</Button>;
    }
    // Для страницы выполнений кнопка не нужна
    if (location.pathname.includes('/executions')) {
      return null;
    }
    return null;
  };

  return (
    <>
      <PageHeader title="Кампании" description="Создавайте и управляйте автоматическими кампаниями.">
        {renderHeaderButton()}
      </PageHeader>
      <SubNav navItems={campaignNavItems} />
      <main className="mt-6">
        <Outlet />
      </main>
    </>
  );
}