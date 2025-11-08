/**
 * Файл: select.jsx
 * Компонент: Select - Выпадающий список
 * 
 * Назначение:
 * Кастомный выпадающий список (dropdown) для выбора одного значения из списка.
 * Более функциональная и стильная альтернатива нативному <select>.
 * 
 * Где используется:
 * - FilterSection: сортировка квартир ("Популярные", "Цена: по возрастанию", и т.д.)
 * - SearchBar: выбор города, количества гостей
 * - ApartmentModal: выбор количества ночей
 * - AdvancedFilters: выбор типа жилья, количества комнат
 * 
 * Структура Select:
 * <Select value={value} onValueChange={setValue}>
 *   <SelectTrigger>
 *     <SelectValue placeholder="Выберите..." />
 *   </SelectTrigger>
 *   <SelectContent>
 *     <SelectItem value="1">Опция 1</SelectItem>
 *     <SelectItem value="2">Опция 2</SelectItem>
 *   </SelectContent>
 * </Select>
 * 
 * Поддерживаемые пропсы:
 * @param {string} value - Текущее выбранное значение
 * @param {function} onValueChange - Обработчик изменения значения
 * @param {boolean} disabled - Отключенное состояние
 * @param {string} size - Размер: "sm" или "default"
 * 
 * Зависимости:
 * - @radix-ui/react-select: базовая логика выпадающего списка
 * - lucide-react: иконки стрелок и галочки
 */

"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "lucide-react";
import "./select.css";

/**
 * Select - Корневой компонент выпадающего списка
 */
function Select({ ...props }) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

/**
 * SelectGroup - Группа элементов в выпадающем списке
 */
function SelectGroup({ ...props }) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

/**
 * SelectValue - Отображение выбранного значения
 */
function SelectValue({ ...props }) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

/**
 * SelectTrigger - Кнопка открытия выпадающего списка
 * @param {string} size - Размер: "sm" или "default"
 */
function SelectTrigger({
  className = "",
  size = "default",
  children,
  ...props
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={`select-trigger select-trigger-${size} ${className}`.trim()}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="select-trigger-icon" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/**
 * SelectContent - Выпадающее меню со списком опций
 * @param {string} position - Позиционирование: "popper" или "item-aligned"
 */
function SelectContent({
  className = "",
  children,
  position = "popper",
  ...props
}) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={`select-content ${position === "popper" ? "select-content-popper" : ""} ${className}`.trim()}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={`select-viewport ${position === "popper" ? "select-viewport-popper" : ""}`.trim()}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

/**
 * SelectLabel - Заголовок группы элементов
 */
function SelectLabel({ className = "", ...props }) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={`select-label ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * SelectItem - Элемент списка (опция)
 */
function SelectItem({ className = "", children, ...props }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={`select-item ${className}`.trim()}
      {...props}
    >
      <span className="select-item-indicator">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="select-check-icon" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

/**
 * SelectSeparator - Разделитель между элементами
 */
function SelectSeparator({ className = "", ...props }) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={`select-separator ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * SelectScrollUpButton - Кнопка прокрутки вверх (для длинных списков)
 */
function SelectScrollUpButton({ className = "", ...props }) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={`select-scroll-button ${className}`.trim()}
      {...props}
    >
      <ChevronUpIcon className="select-scroll-icon" />
    </SelectPrimitive.ScrollUpButton>
  );
}

/**
 * SelectScrollDownButton - Кнопка прокрутки вниз
 */
function SelectScrollDownButton({ className = "", ...props }) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={`select-scroll-button ${className}`.trim()}
      {...props}
    >
      <ChevronDownIcon className="select-scroll-icon" />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
