import { useState, useEffect } from 'react';

/**
 * Кастомный хук, который откладывает обновление значения на указанную задержку.
 * Полезен для инпутов поиска, чтобы не отправлять запрос на каждое нажатие клавиши.
 *
 * @param value - Значение для отслеживания (например, из инпута).
 * @param delay - Задержка в миллисекундах.
 * @returns - Отложенное значение.
 */
export function useDebounce<T>(value: T, delay: number): T {
  // Состояние для хранения отложенного значения
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Устанавливаем таймер, который обновит значение после задержки
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Очищаем таймер при каждом изменении значения или при размонтировании компонента
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Эффект перезапускается только если value или delay изменились

  return debouncedValue;
}