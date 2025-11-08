/**
 * Файл: popover.jsx
 * Компонент: Popover - Всплывающее окно
 * 
 * Назначение:
 * Всплывающее окно с контентом, привязанное к триггеру.
 * Более гибкая альтернатива Tooltip для интерактивного контента.
 * 
 * Где используется:
 * - DatePicker: выбор дат с календарем
 * - FilterSection: дополнительные опции фильтров
 * - ApartmentCard: быстрый просмотр деталей
 * - Header: расширенное меню уведомлений
 * 
 * Поддерживаемые пропсы:
 * @param {boolean} open - Открыто ли окно
 * @param {function} onOpenChange - Обработчик изменения состояния
 * @param {string} align - Выравнивание: "start", "center", "end"
 * @param {string} side - Сторона: "top", "right", "bottom", "left"
 * @param {number} sideOffset - Отступ от триггера
 * 
 * Зависимости:
 * - @radix-ui/react-popover: базовая логика popover
 */

"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import "./popover.css";

function Popover({ ...props }) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className = "",
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={`popover-content ${className}`.trim()}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({ ...props }) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
