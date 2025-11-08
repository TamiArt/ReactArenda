/**
 * Файл: dropdown-menu.jsx
 * Компонент: DropdownMenu - Выпадающее меню
 * 
 * Назначение:
 * Контекстное меню с действиями, которое появляется при клике на триггер.
 * Поддерживает вложенные подменю, чекбоксы, радио-кнопки, разделители.
 * 
 * Где используется:
 * - Header: меню пользователя (Профиль, Настройки, Выход)
 * - ApartmentCard: меню действий (Поделиться, Пожаловаться, Избранное)
 * - FilterSection: дополнительные опции сортировки/фильтрации
 * - MapView: контекстное меню маркеров на карте
 * 
 * Структура DropdownMenu:
 * <DropdownMenu>
 *   <DropdownMenuTrigger>Открыть меню</DropdownMenuTrigger>
 *   <DropdownMenuContent>
 *     <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem>Профиль</DropdownMenuItem>
 *     <DropdownMenuItem>Настройки</DropdownMenuItem>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem variant="destructive">Выход</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * 
 * Поддерживаемые пропсы:
 * @param {boolean} open - Открыто ли меню
 * @param {function} onOpenChange - Обработчик изменения состояния
 * @param {string} variant - Вариант элемента: "default" или "destructive"
 * @param {boolean} inset - Отступ слева (для элементов с иконками)
 * 
 * Зависимости:
 * - @radix-ui/react-dropdown-menu: базовая логика
 * - lucide-react: иконки (CheckIcon, ChevronRightIcon, CircleIcon)
 */

"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import "./dropdown-menu.css";

/**
 * DropdownMenu - Корневой компонент
 */
function DropdownMenu({ ...props }) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

/**
 * DropdownMenuPortal - Портал для рендера вне DOM
 */
function DropdownMenuPortal({ ...props }) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  );
}

/**
 * DropdownMenuTrigger - Кнопка открытия меню
 */
function DropdownMenuTrigger({ ...props }) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  );
}

/**
 * DropdownMenuContent - Контейнер меню
 */
function DropdownMenuContent({
  className = "",
  sideOffset = 4,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={`dropdown-menu-content ${className}`.trim()}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

/**
 * DropdownMenuGroup - Группа элементов
 */
function DropdownMenuGroup({ ...props }) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  );
}

/**
 * DropdownMenuItem - Элемент меню
 */
function DropdownMenuItem({
  className = "",
  inset = false,
  variant = "default",
  ...props
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={`dropdown-menu-item ${inset ? "dropdown-menu-item-inset" : ""} ${variant === "destructive" ? "dropdown-menu-item-destructive" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DropdownMenuCheckboxItem - Элемент с чекбоксом
 */
function DropdownMenuCheckboxItem({
  className = "",
  children,
  checked,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={`dropdown-menu-checkbox-item ${className}`.trim()}
      checked={checked}
      {...props}
    >
      <span className="dropdown-menu-indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="dropdown-menu-check-icon" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

/**
 * DropdownMenuRadioGroup - Группа радио-элементов
 */
function DropdownMenuRadioGroup({ ...props }) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  );
}

/**
 * DropdownMenuRadioItem - Радио-элемент
 */
function DropdownMenuRadioItem({
  className = "",
  children,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={`dropdown-menu-radio-item ${className}`.trim()}
      {...props}
    >
      <span className="dropdown-menu-indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <CircleIcon className="dropdown-menu-radio-icon" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

/**
 * DropdownMenuLabel - Метка группы
 */
function DropdownMenuLabel({
  className = "",
  inset = false,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={`dropdown-menu-label ${inset ? "dropdown-menu-label-inset" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DropdownMenuSeparator - Разделитель
 */
function DropdownMenuSeparator({ className = "", ...props }) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={`dropdown-menu-separator ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DropdownMenuShortcut - Клавиатурное сокращение
 */
function DropdownMenuShortcut({ className = "", ...props }) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={`dropdown-menu-shortcut ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DropdownMenuSub - Подменю
 */
function DropdownMenuSub({ ...props }) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

/**
 * DropdownMenuSubTrigger - Триггер подменю
 */
function DropdownMenuSubTrigger({
  className = "",
  inset = false,
  children,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={`dropdown-menu-sub-trigger ${inset ? "dropdown-menu-sub-trigger-inset" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
      <ChevronRightIcon className="dropdown-menu-chevron" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

/**
 * DropdownMenuSubContent - Контент подменю
 */
function DropdownMenuSubContent({ className = "", ...props }) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={`dropdown-menu-sub-content ${className}`.trim()}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
