/**
 * Файл: drawer.jsx
 * Компонент: Drawer - Выдвижная панель снизу (мобильная версия Sheet)
 * 
 * Назначение:
 * Выдвижная панель для мобильных устройств.
 * Обычно используется вместо Dialog на мобильных.
 * 
 * Примечание:
 * Для полной функциональности требуется библиотека 'vaul'.
 * В текущей реализации используется как алиас для Sheet.
 */

"use client";

import * as React from "react";
import "./drawer.css";

// Заглушка для Drawer (требуется библиотека 'vaul')
// В большинстве случаев можно использовать Sheet вместо Drawer

function Drawer({ ...props }) {
  return <div data-slot="drawer" {...props} />;
}

function DrawerTrigger({ ...props }) {
  return <button data-slot="drawer-trigger" {...props} />;
}

function DrawerContent({ className = "", ...props }) {
  return (
    <div
      data-slot="drawer-content"
      className={`drawer-content ${className}`.trim()}
      {...props}
    />
  );
}

function DrawerHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="drawer-header"
      className={`drawer-header ${className}`.trim()}
      {...props}
    />
  );
}

function DrawerFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="drawer-footer"
      className={`drawer-footer ${className}`.trim()}
      {...props}
    />
  );
}

function DrawerTitle({ className = "", ...props }) {
  return (
    <div
      data-slot="drawer-title"
      className={`drawer-title ${className}`.trim()}
      {...props}
    />
  );
}

function DrawerDescription({ className = "", ...props }) {
  return (
    <div
      data-slot="drawer-description"
      className={`drawer-description ${className}`.trim()}
      {...props}
    />
  );
}

function DrawerClose({ ...props }) {
  return <button data-slot="drawer-close" {...props} />;
}

export {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
};
