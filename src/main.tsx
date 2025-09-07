import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Асинхронная функция для включения мокирования API
async function enableMocking() {
  // Мы включаем моки только в режиме разработки
//   if (process.env.NODE_ENV !== 'development') {
//     return;
//   }
 
  // Динамический импорт воркера, чтобы он не попадал в продакшн-сборку
  const { worker } = await import('./api/mocks/browser.ts');
 
  // Запускаем воркер. `start()` возвращает Promise.
  return worker.start();
}

// Вызываем функцию мокирования и только после её завершения рендерим приложение
enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});