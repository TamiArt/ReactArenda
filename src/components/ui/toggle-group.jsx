/**
 * Файл: toggle-group.jsx
 * Компонент: ToggleGroup - Группа переключателей
 */

"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import "./toggle-group.css";

function ToggleGroup({
  className = "",
  ...props
}) {
  return (
    <ToggleGroupPrimitive.Root
      className={`toggle-group ${className}`.trim()}
      {...props}
    />
  );
}

function ToggleGroupItem({
  className = "",
  ...props
}) {
  return (
    <ToggleGroupPrimitive.Item
      className={`toggle-group-item ${className}`.trim()}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
