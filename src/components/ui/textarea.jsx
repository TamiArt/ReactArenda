/**
 * Файл: textarea.jsx
 * Компонент: Textarea - Многострочное текстовое поле
 * 
 * Назначение:
 * Стилизованное многострочное поле ввода для длинного текста.
 * Используется для комментариев, сообщений, описаний.
 * 
 * Где используется:
 * - ApartmentModal: поле "Дополнительные пожелания" при бронировании
 * - Формы обратной связи: сообщение для администратора
 * - Отзывы: текст отзыва о квартире
 * 
 * Поддерживаемые пропсы:
 * @param {string} placeholder - Подсказка для пользователя
 * @param {string} value - Значение поля
 * @param {function} onChange - Обработчик изменения значения
 * @param {number} rows - Количество видимых строк (по умолчанию авто)
 * @param {boolean} disabled - Отключенное состояние
 * @param {boolean} required - Обязательное поле
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * <Textarea 
 *   placeholder="Ваши дополнительные пожелания..." 
 *   rows={4}
 * />
 * 
 * <Textarea 
 *   value={comment}
 *   onChange={(e) => setComment(e.target.value)}
 *   placeholder="Оставьте отзыв..."
 * />
 */

import * as React from "react";
import "./textarea.css";

/**
 * Компонент Textarea
 * Создает стилизованное многострочное поле ввода
 */
function Textarea({ className = "", ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={`textarea ${className}`.trim()}
      {...props}
    />
  );
}

export { Textarea };
