/**
 * Файл: resizable.jsx
 * Компонент: Resizable - Изменяемые панели
 * 
 * Назначение:
 * Панели с изменяемым размером (перетаскиванием разделителя).
 * Требует библиотеку 'react-resizable-panels'.
 * 
 * Примечание:
 * Базовая реализация-заглушка. Для полной функциональности
 * установите: npm install react-resizable-panels
 */

"use client";

import * as React from "react";
import "./resizable.css";

function ResizablePanelGroup({
  className = "",
  ...props
}) {
  return (
    <div
      data-slot="resizable-panel-group"
      className={`resizable-panel-group ${className}`.trim()}
      {...props}
    />
  );
}

function ResizablePanel({
  className = "",
  ...props
}) {
  return (
    <div
      data-slot="resizable-panel"
      className={`resizable-panel ${className}`.trim()}
      {...props}
    />
  );
}

function ResizableHandle({
  className = "",
  ...props
}) {
  return (
    <div
      data-slot="resizable-handle"
      className={`resizable-handle ${className}`.trim()}
      {...props}
    />
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
