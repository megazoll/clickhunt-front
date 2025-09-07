import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router } from './router';

// Создаем единственный экземпляр клиента React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Глобальные настройки для всех запросов
      refetchOnWindowFocus: false, // Отключаем повторный запрос при фокусе окна
      staleTime: 5 * 60 * 1000, // Данные считаются "свежими" в течение 5 минут
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;