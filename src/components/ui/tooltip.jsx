/**
 * Файл: tooltip.jsx
 * Компонент: Tooltip - Всплывающая подсказка
 * 
 * Назначение:
 * Небольшая всплывающая подсказка при наведении на элемент.
 * Используется для пояснения иконок, кнопок, сокращений.
 * 
 * Где используется:
 * - Header: подсказки для иконок (Уведомления, Профиль)
 * - ApartmentCard: подсказки для иконок удобств (Wi-Fi, Кухня и т.д.)
 * - MapView: подсказки для маркеров квартир
 * - FilterSection: пояснения к фильтрам
 * 
 * Структура Tooltip:
 * <Tooltip>
 *   <TooltipTrigger>Наведи на меня</TooltipTrigger>
 *   <TooltipContent>Это подсказка</TooltipContent>
 * </Tooltip>
 * 
 * Поддерживаемые пропсы:
 * @param {number} delayDuration - Задержка появления (мс), по умолчанию 0
 * @param {number} sideOffset - Отступ от триггера (px)
 * @param {string} side - Сторона: "top", "right", "bottom", "left"
 * 
 * Зависимости:
 * - @radix-ui/react-tooltip: базовая логика подсказок
 */

"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import "./tooltip.css";

/**
 * TooltipProvider - Провайдер для всех подсказок
 */
function TooltipProvider({ delayDuration = 0, ...props }) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

/**
 * Tooltip - Корневой компонент подсказки
 */
function Tooltip({ ...props }) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

/**
 * TooltipTrigger - Элемент, при наведении на который показывается подсказка
 */
function TooltipTrigger({ ...props }) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/**
 * TooltipContent - Содержимое подсказки
 */
function TooltipContent({
  className = "",
  sideOffset = 0,
  children,
  ...props
}) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={`tooltip-content ${className}`.trim()}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="tooltip-arrow" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
