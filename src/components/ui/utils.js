/**
 * Файл: utils.js
 * Утилиты для компонентов UI
 * 
 * Описание:
 * Вспомогательные функции для работы с компонентами.
 * Основная функция - cn() для объединения CSS классов.
 */

/**
 * cn - Class Names
 * Объединяет несколько классов в одну строку, фильтруя пустые значения
 * 
 * @param {...any} inputs - Классы для объединения
 * @returns {string} - Объединенная строка классов
 * 
 * Примеры:
 * cn("button", "primary") // "button primary"
 * cn("button", isActive && "active") // "button active" или "button"
 * cn("button", null, undefined, "primary") // "button primary"
 */
export function cn(...inputs) {
  return inputs
    .flat()
    .filter(Boolean)
    .join(" ")
    .trim();
}
