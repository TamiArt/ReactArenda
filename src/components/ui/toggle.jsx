/**
 * Файл: toggle.jsx
 * Компонент: Toggle - Кнопка-переключатель
 */

"use client";

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import "./toggle.css";

function Toggle({
  className = "",
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={`toggle toggle-${variant} toggle-${size} ${className}`.trim()}
      {...props}
    />
  );
}

export { Toggle };
