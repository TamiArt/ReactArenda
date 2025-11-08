/**
 * Файл: context-menu.jsx
 * Компонент: ContextMenu - Контекстное меню (по правому клику)
 * 
 * Назначение:
 * Меню, которое появляется при правом клике мыши на элементе.
 * Похоже на DropdownMenu, но активируется правым кликом.
 */

"use client";

import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import "./context-menu.css";

const ContextMenu = ContextMenuPrimitive.Root;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
const ContextMenuGroup = ContextMenuPrimitive.Group;
const ContextMenuPortal = ContextMenuPrimitive.Portal;
const ContextMenuSub = ContextMenuPrimitive.Sub;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

function ContextMenuSubTrigger({
  className = "",
  inset = false,
  children,
  ...props
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      className={`context-menu-sub-trigger ${inset ? "context-menu-inset" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
      <ChevronRightIcon className="context-menu-chevron" />
    </ContextMenuPrimitive.SubTrigger>
  );
}

function ContextMenuSubContent({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.SubContent
      className={`context-menu-content ${className}`.trim()}
      {...props}
    />
  );
}

function ContextMenuContent({
  className = "",
  ...props
}) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        className={`context-menu-content ${className}`.trim()}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

function ContextMenuItem({
  className = "",
  inset = false,
  ...props
}) {
  return (
    <ContextMenuPrimitive.Item
      className={`context-menu-item ${inset ? "context-menu-inset" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({
  className = "",
  children,
  checked,
  ...props
}) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      className={`context-menu-checkbox-item ${className}`.trim()}
      checked={checked}
      {...props}
    >
      <span className="context-menu-indicator">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon className="context-menu-check-icon" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

function ContextMenuRadioItem({
  className = "",
  children,
  ...props
}) {
  return (
    <ContextMenuPrimitive.RadioItem
      className={`context-menu-radio-item ${className}`.trim()}
      {...props}
    >
      <span className="context-menu-indicator">
        <ContextMenuPrimitive.ItemIndicator>
          <CircleIcon className="context-menu-radio-icon" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

function ContextMenuLabel({
  className = "",
  inset = false,
  ...props
}) {
  return (
    <ContextMenuPrimitive.Label
      className={`context-menu-label ${inset ? "context-menu-inset" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function ContextMenuSeparator({ className = "", ...props }) {
  return (
    <ContextMenuPrimitive.Separator
      className={`context-menu-separator ${className}`.trim()}
      {...props}
    />
  );
}

function ContextMenuShortcut({ className = "", ...props }) {
  return (
    <span
      className={`context-menu-shortcut ${className}`.trim()}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};
