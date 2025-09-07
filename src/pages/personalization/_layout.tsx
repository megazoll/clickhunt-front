import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { SubNav } from '@/components/shared/SubNav';
import { Button } from '@/components/ui/button';

const personalizationNavItems = [
  { href: '/personalization/widgets', label: 'Виджеты' },
  { href: '/personalization/recommendations', label: 'Рекомендации' },
];

export function PersonalizationLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Не показываем заголовок и подменю на странице редактора для более чистого вида
  const isEditorPage = location.pathname.includes('/widgets/');

  const renderHeaderButton = () => {
    if (location.pathname.includes('/widgets')) {
      return <Button onClick={() => navigate('/personalization/widgets/new')}>+ Создать виджет</Button>;
    }
    if (location.pathname.includes('/recommendations')) {
        return <Button>+ Создать блок</Button>;
    }
    return null;
  };

  return (
    <>
      {/* Прячем основной заголовок и навигацию на странице редактора */}
      {!isEditorPage && (
        <>
          <PageHeader title="Персонализация" description="Управляйте динамическими элементами на вашем сайте.">
            {renderHeaderButton()}
          </PageHeader>
          <SubNav navItems={personalizationNavItems} />
        </>
      )}
      <main className={!isEditorPage ? 'mt-6' : ''}>
        <Outlet />
      </main>
    </>
  );
}