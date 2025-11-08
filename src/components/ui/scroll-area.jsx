/**
 * Файл: scroll-area.jsx
 * Компонент: ScrollArea - Кастомная область прокрутки
 */

"use client";

import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import "./scroll-area.css";

function ScrollArea({ className = "", children, ...props }) {
  return (
    <ScrollAreaPrimitive.Root
      className={`scroll-area ${className}`.trim()}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport className="scroll-area-viewport">
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({ className = "", orientation = "vertical", ...props }) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      orientation={orientation}
      className={`scroll-area-scrollbar ${className}`.trim()}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb className="scroll-area-thumb" />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
