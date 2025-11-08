/**
 * Файл: menubar.jsx
 * Компонент: Menubar - Панель меню
 */

"use client";

import * as React from "react";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import "./menubar.css";

const MenubarMenu = MenubarPrimitive.Menu;
const MenubarGroup = MenubarPrimitive.Group;
const MenubarPortal = MenubarPrimitive.Portal;
const MenubarSub = MenubarPrimitive.Sub;
const MenubarRadioGroup = MenubarPrimitive.RadioGroup;

function Menubar({ className = "", ...props }) {
  return (
    <MenubarPrimitive.Root
      className={`menubar ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarTrigger({ className = "", ...props }) {
  return (
    <MenubarPrimitive.Trigger
      className={`menubar-trigger ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarSubTrigger({
  className = "",
  inset = false,
  children,
  ...props
}) {
  return (
    <MenubarPrimitive.SubTrigger
      className={`menubar-sub-trigger ${inset ? "menubar-inset" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
      <ChevronRightIcon className="menubar-chevron" />
    </MenubarPrimitive.SubTrigger>
  );
}

function MenubarSubContent({ className = "", ...props }) {
  return (
    <MenubarPrimitive.SubContent
      className={`menubar-content ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarContent({
  className = "",
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={`menubar-content ${className}`.trim()}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

function MenubarItem({
  className = "",
  inset = false,
  ...props
}) {
  return (
    <MenubarPrimitive.Item
      className={`menubar-item ${inset ? "menubar-inset" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarCheckboxItem({
  className = "",
  children,
  checked,
  ...props
}) {
  return (
    <MenubarPrimitive.CheckboxItem
      className={`menubar-checkbox-item ${className}`.trim()}
      checked={checked}
      {...props}
    >
      <span className="menubar-indicator">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="menubar-check-icon" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
}

function MenubarRadioItem({ className = "", children, ...props }) {
  return (
    <MenubarPrimitive.RadioItem
      className={`menubar-radio-item ${className}`.trim()}
      {...props}
    >
      <span className="menubar-indicator">
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon className="menubar-radio-icon" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  );
}

function MenubarLabel({
  className = "",
  inset = false,
  ...props
}) {
  return (
    <MenubarPrimitive.Label
      className={`menubar-label ${inset ? "menubar-inset" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarSeparator({ className = "", ...props }) {
  return (
    <MenubarPrimitive.Separator
      className={`menubar-separator ${className}`.trim()}
      {...props}
    />
  );
}

function MenubarShortcut({ className = "", ...props }) {
  return (
    <span
      className={`menubar-shortcut ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
};
