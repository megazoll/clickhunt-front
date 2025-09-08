import { useState } from 'react'; // <-- Добавить
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useUIStore } from '@/store/ui.store';
import { Menu, Sparkles } from 'lucide-react'; // <-- Добавить Sparkles
import { NlpAssistant } from '@/components/shared/NlpAssistant'; // <-- НОВЫЙ ИМПОРТ

/**
 * Основной макет приложения для авторизованных пользователей.
 * Включает в себя постоянную боковую панель для десктопа,
 * скрытую боковую панель (Sheet) для мобильных устройств,
 * верхний хедер и основную область для контента страницы.
 */
export function RootLayout() {
  // Получаем состояние и методы для управления мобильным сайдбаром из Zustand store
  const { isSidebarOpen, openSidebar, closeSidebar } = useUIStore();
  const [isAssistantOpen, setIsAssistantOpen] = useState(false); // <-- НОВОЕ СОСТОЯНИЕ

  return (
    <> {/* Используем фрагмент, чтобы NlpAssistant был на верхнем уровне */}
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* 1. Десктопная боковая панель */}
      {/* Она видима только на экранах `md` и больше */}
      <Sidebar />

      {/* 2. Основной контейнер для контента */}
      <div className="flex flex-1 flex-col overflow-hidden">
        
        {/* 2.1. Хедер, который включает мобильный триггер */}
        <header className="flex h-16 items-center justify-between border-b bg-white px-4 md:px-8 dark:bg-gray-800 dark:border-gray-700">
          {/* Кнопка-гамбургер для открытия мобильного меню */}
          {/* Видима только на экранах меньше `md` */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={openSidebar}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Открыть меню</span>
            </Button>
          </div>

          {/* ▼▼▼ НОВАЯ КНОПКА ВЫЗОВА АССИСТЕНТА ▼▼▼ */}
          <Button
              variant="outline"
              className="w-64 justify-start text-muted-foreground gap-2 hidden md:flex"
              onClick={() => setIsAssistantOpen(true)}
          >
              <Sparkles className="h-4 w-4" />
              Спросите ClickHunt...
          </Button>

          <div className="flex w-full items-center justify-end md:w-auto">
             <Header />
          </div>
        </header>

        {/* 2.2. Основная область контента страницы */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {/* React Router будет рендерить здесь соответствующий компонент страницы */}
          <Outlet />
        </main>
      </div>

      {/* 3. Мобильная боковая панель (выдвигающаяся) */}
      {/* Используем компонент Sheet из shadcn/ui для готовой и доступной реализации */}
      <Sheet open={isSidebarOpen} onOpenChange={closeSidebar}>
        <SheetContent side="left" className="w-56 p-0">
          {/* Переиспользуем тот же самый компонент Sidebar */}
          <Sidebar />
        </SheetContent>
      </Sheet>
    </div>

      {/* ▼▼▼ КОМПОНЕНТ АССИСТЕНТА ▼▼▼ */}
      <NlpAssistant isOpen={isAssistantOpen} setIsOpen={setIsAssistantOpen} />
    </>
  );
}