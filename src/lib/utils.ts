// src/lib/utils.ts

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Объединяет классы Tailwind CSS без конфликтов.
 * 
 * Эта функция является основой для создания гибких и переопределяемых
 * компонентов в стиле shadcn/ui.
 * 
 * @param inputs - Список классов для объединения. Могут быть строками, объектами или массивами.
 * @returns - Итоговая строка классов.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// =================================================================
// ЗДЕСЬ МОЖНО ДОБАВЛЯТЬ ДРУГИЕ ГЛОБАЛЬНЫЕ УТИЛИТЫ
// =================================================================

/**
 * Форматирует число в денежную строку с символом рубля.
 * @param amount - Число для форматирования.
 * @returns - Строка вида "12 345 ₽".
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Форматирует ISO-строку даты в локализованный вид.
 * @param dateString - Дата в формате ISO (например, "2025-09-07T10:00:00Z").
 * @returns - Строка вида "7 сентября 2025 г.".
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Генерирует инициалы из имени.
 * @param name - Полное имя (например, "Иван Иванов").
 * @returns - Инициалы (например, "ИИ").
 */
export function getInitials(name: string | null | undefined): string {
  if (!name) return '';
  const names = name.split(' ');
  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase();
  }
  return (names[0].charAt(0) + (names[names.length - 1].charAt(0) || '')).toUpperCase();
}