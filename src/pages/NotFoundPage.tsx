import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Frown } from 'lucide-react';

/**
 * Страница "404 - Не найдено".
 * Отображается для всех неопределенных маршрутов.
 * Предоставляет пользователю информацию об ошибке и ссылку для возврата на главную страницу.
 */
export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-center p-4">
      <Frown className="h-24 w-24 text-primary/30 mb-6" strokeWidth={1.5} />
      
      <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
      
      <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-2">
        Ой! Страница не найдена.
      </h2>
      
      <p className="text-muted-foreground mb-8 max-w-md">
        К сожалению, мы не смогли найти страницу, которую вы ищете. 
        Возможно, она была перемещена, удалена или вы просто ошиблись в адресе.
      </p>
      
      <Button asChild size="lg">
        {/*
          Используем `asChild` проп, чтобы кнопка отрендерилась как компонент Link,
          сохранив при этом все стили и поведение кнопки. Это лучший подход для навигации.
        */}
        <Link to="/">
          <Home className="mr-2 h-4 w-4" />
          Вернуться на Дашборд
        </Link>
      </Button>
    </div>
  );
}