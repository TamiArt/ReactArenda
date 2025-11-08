/**
 * Файл: hover-card.jsx
 * Компонент: HoverCard - Карточка при наведении
 */

"use client";

import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import "./hover-card.css";

function HoverCard({ ...props }) {
  return <HoverCardPrimitive.Root {...props} />;
}

function HoverCardTrigger({ ...props }) {
  return <HoverCardPrimitive.Trigger {...props} />;
}

function HoverCardContent({
  className = "",
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return (
    <HoverCardPrimitive.Content
      align={align}
      sideOffset={sideOffset}
      className={`hover-card-content ${className}`.trim()}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
