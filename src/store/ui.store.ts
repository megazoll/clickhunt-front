import { create } from 'zustand';

// Определяем типы для нашего состояния и действий
interface UIState {
  isSidebarOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
}

/**
 * Хранилище для управления глобальным состоянием UI.
 * Например, для открытия/закрытия мобильного меню.
 */
export const useUIStore = create<UIState>((set) => ({
  // Начальное состояние
  isSidebarOpen: false,

  // Действия (Actions) для изменения состояния
  openSidebar: () => set({ isSidebarOpen: true }),
  closeSidebar: () => set({ isSidebarOpen: false }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));