/**
 * Файл: separator.jsx
 * Компонент: Separator - Разделитель
 * 
 * Назначение:
 * Визуальный или семантический разделитель контента.
 * Тонкая линия для разделения секций.
 * 
 * Где используется:
 * - Header: разделитель между элементами навигации
 * - ApartmentModal: разделитель между секциями (характеристики, цена, бронирование)
 * - Footer: разделитель между группами ссылок
 * - Card: разделитель между Header и Content
 * 
 * Поддерживаемые пропсы:
 * @param {string} orientation - Ориентация: "horizontal" (по умолчанию) или "vertical"
 * @param {boolean} decorative - Декоративный разделитель (true) или семантический (false)
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * // Горизонтальный разделитель
 * <Separator />
 * 
 * // Вертикальный разделитель
 * <Separator orientation="vertical" />
 * 
 * // Семантический разделитель (для screen readers)
 * <Separator decorative={false} />
 * 
 * Зависимости:
 * - @radix-ui/react-separator: базовая логика с поддержкой доступности
 */

"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import "./separator.css";

/**
 * Компонент Separator
 * Создает визуальный разделитель контента
 */
function Separator({
  className = "",
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator-root"
      decorative={decorative}
      orientation={orientation}
      className={`separator separator-${orientation} ${className}`.trim()}
      {...props}
    />
  );
}

export { Separator };
