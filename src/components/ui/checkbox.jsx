/**
 * Файл: checkbox.jsx
 * Компонент: Checkbox - Чекбокс (флажок)
 * 
 * Назначение:
 * Элемент выбора с двумя состояниями: отмечен/не отмечен.
 * Используется для множественного выбора опций.
 * 
 * Где используется:
 * - AdvancedFilters: выбор удобств (Wi-Fi, Кухня, Стиральная машина и т.д.)
 * - AdvancedFilters: выбор районов Нижнего Новгорода
 * - Формы: согласие с условиями, подписки
 * 
 * Состояния:
 * - unchecked: не отмечен (пустой квадрат)
 * - checked: отмечен (галочка с градиентом)
 * - indeterminate: частично отмечен (минус, для групп)
 * 
 * Поддерживаемые пропсы:
 * @param {boolean|"indeterminate"} checked - Состояние чекбокса
 * @param {function} onCheckedChange - Обработчик изменения состояния
 * @param {boolean} disabled - Отключенное состояние
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * <Checkbox checked={isChecked} onCheckedChange={setIsChecked} />
 * 
 * С меткой:
 * <label className="flex items-center gap-2">
 *   <Checkbox />
 *   <span>Wi-Fi</span>
 * </label>
 * 
 * Зависимости:
 * - @radix-ui/react-checkbox: базовая логика чекбокса
 * - lucide-react: иконка галочки (CheckIcon)
 */

"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "lucide-react";
import "./checkbox.css";

/**
 * Компонент Checkbox
 * Создает стилизованный чекбокс с галочкой
 */
function Checkbox({ className = "", ...props }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={`checkbox ${className}`.trim()}
      {...props}
    >
      {/* Индикатор (галочка) - показывается только когда checked */}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="checkbox-indicator"
      >
        <CheckIcon className="checkbox-icon" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
