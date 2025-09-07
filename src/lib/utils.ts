import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Объединяет классы Tailwind CSS без конфликтов.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Форматирует число в денежную строку с символом рубля.
 * @param amount - Число для форматирования.
 * @returns - Строка вида "12 345 ₽".
 */
export function formatCurrency(amount: number): string {
  if (isNaN(amount)) return ""; // Добавим проверку на случай невалидных данных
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
  try {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch (e) {
    return ""; // Возвращаем пустую строку, если дата невалидна
  }
}

/**
 * Генерирует инициалы из имени.
 * @param name - Полное имя (например, "Иван Иванов").
 * @returns - Инициалы (например, "ИИ").
 */
export function getInitials(name: string | null | undefined): string {
  if (!name) return '';
  const names = name.trim().split(' ');
  if (names.length === 1 && names[0] !== '') {
    return names[0].substring(0, 2).toUpperCase();
  }
  if (names.length > 1) {
    const firstNameInitial = names[0].charAt(0);
    const lastNameInitial = names[names.length - 1].charAt(0);
    return (firstNameInitial + lastNameInitial).toUpperCase();
  }
  return '';
}