/**
 * Файл: input.jsx
 * Компонент: Input - Поле ввода
 * 
 * Назначение:
 * Базовый UI компонент для создания полей ввода различных типов.
 * Стилизованное поле с поддержкой состояний (focus, disabled, invalid).
 * 
 * Где используется:
 * - HeroSection: поля для города, дат заезда/выезда
 * - SearchBar: поле поиска квартир
 * - ApartmentModal: форма бронирования (даты, количество гостей)
 * - AdvancedFilters: поля фильтров (цена от-до)
 * - Формы входа/регистрации
 * 
 * Поддерживаемые типы:
 * - text: обычный текст (по умолчанию)
 * - email: электронная почта
 * - password: пароль (скрытый текст)
 * - date: выбор даты
 * - number: числа
 * - tel: телефон
 * - file: загрузка файла
 * - и все другие HTML input types
 * 
 * Поддерживаемые пропсы:
 * @param {string} type - Тип поля ввода
 * @param {string} placeholder - Подсказка для пользователя
 * @param {string} value - Значение поля
 * @param {function} onChange - Обработчик изменения значения
 * @param {boolean} disabled - Отключенное состояние
 * @param {boolean} required - Обязательное поле
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * <Input type="text" placeholder="Введите город" />
 * <Input type="date" />
 * <Input type="email" placeholder="example@mail.com" />
 */

import * as React from "react";
import "./input.css";

/**
 * Компонент Input
 * Создает стилизованное поле ввода
 */
function Input({ className = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={`input ${className}`.trim()}
      {...props}
    />
  );
}

export { Input };
