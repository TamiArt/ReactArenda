/**
 * Файл: label.jsx
 * Компонент: Label - Метка для форм
 * 
 * Назначение:
 * Текстовая метка для полей ввода и других элементов форм.
 * Улучшает доступность - связывает текст с полем через htmlFor/id.
 * 
 * Где используется:
 * - SearchBar: метки для полей поиска ("Город", "Даты", "Гости")
 * - ApartmentModal: метки в форме бронирования
 * - AdvancedFilters: метки фильтров ("Цена", "Количество комнат", "Удобства")
 * - Формы входа/регистрации
 * 
 * Поддерживаемые пропсы:
 * @param {string} htmlFor - ID поля, к которому привязана метка
 * @param {string} className - Дополнительные CSS классы
 * @param {React.ReactNode} children - Текст метки
 * 
 * Примеры использования:
 * <Label htmlFor="email">Электронная почта</Label>
 * <Input id="email" type="email" />
 * 
 * <Label htmlFor="guests">Количество гостей</Label>
 * <Input id="guests" type="number" />
 * 
 * Зависимости:
 * - @radix-ui/react-label: базовая функциональность (связь с полем)
 */

"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import "./label.css";

/**
 * Компонент Label
 * Создает стилизованную метку для полей формы
 */
function Label({ className = "", ...props }) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={`label ${className}`.trim()}
      {...props}
    />
  );
}

export { Label };
