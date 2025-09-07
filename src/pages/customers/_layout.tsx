import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { SubNav } from '@/components/shared/SubNav';
import { Button } from '@/components/ui/button';

const customersNavItems = [
  { href: '/customers/all', label: 'Все клиенты' },
  { href: '/customers/segments', label: 'Сегменты' },
];

export function CustomersLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Показываем кнопку "Создать" в зависимости от текущей страницы
  const renderHeaderButton = () => {
    // Не показываем кнопки на странице профиля клиента
    if (!location.pathname.includes('/all') && !location.pathname.includes('/segments')) {
        return null;
    }
    if (location.pathname.includes('/segments')) {
      return <Button onClick={() => alert('Переход к созданию сегмента')}>+ Создать сегмент</Button>;
    }
    // По умолчанию показываем кнопку для страницы "Все клиенты"
    return <Button>+ Добавить клиента</Button>;
  };

  return (
    <>
      <PageHeader title="Клиенты" description="Управляйте вашей клиентской базой и сегментами.">
        {renderHeaderButton()}
      </PageHeader>

      {/*
        Показываем подменю только на страницах "Все клиенты" и "Сегменты",
        скрывая его на детальной странице профиля клиента.
      */}
      {(location.pathname === '/customers/all' || location.pathname === '/customers/segments') && (
        <SubNav navItems={customersNavItems} />
      )}

      <main>
        <Outlet />
      </main>
    </>
  );
}