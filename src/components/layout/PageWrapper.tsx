import React from 'react';

interface PageWrapperProps {
  children: React.ReactNode;
}

/**
 * Обертка для основного контента страницы.
 * Обеспечивает консистентные отступы и максимальную ширину.
 */
export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="p-8">
      {/*
        Можно добавить `max-w-7xl mx-auto`, если нужен контейнер с ограниченной шириной.
        Для большинства SaaS-дашбордов контент занимает всю доступную ширину.
      */}
      {children}
    </div>
  );
}