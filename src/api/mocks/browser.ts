import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Эта функция настраивает сервис-воркер со всеми нашими обработчиками запросов.
export const worker = setupWorker(...handlers);