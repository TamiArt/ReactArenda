/**
 * Файл: switch.jsx
 * Компонент: Switch - Переключатель
 * 
 * Назначение:
 * Тумблер (переключатель) для включения/выключения опций.
 * Визуальная альтернатива чекбоксу для булевых значений.
 * 
 * Где используется:
 * - AdvancedFilters: "Показывать только доступные" (фильтр по доступности)
 * - Настройки: включение уведомлений, темной темы и т.д.
 * - ApartmentCard: "Добавить в избранное" (альтернативный вариант)
 * 
 * Поддерживаемые пропсы:
 * @param {boolean} checked - Состояние переключателя (включен/выключен)
 * @param {function} onCheckedChange - Обработчик изменения состояния
 * @param {boolean} disabled - Отключенное состояние
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * <Switch 
 *   checked={isEnabled} 
 *   onCheckedChange={setIsEnabled} 
 * />
 * 
 * С меткой:
 * <label className="flex items-center gap-2">
 *   <Switch checked={notifications} onCheckedChange={setNotifications} />
 *   <span>Уведомления</span>
 * </label>
 * 
 * Зависимости:
 * - @radix-ui/react-switch: базовая логика переключателя
 */

"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import "./switch.css";

/**
 * Компонент Switch
 * Создает тумблер-переключатель
 */
function Switch({ className = "", ...props }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={`switch ${className}`.trim()}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
