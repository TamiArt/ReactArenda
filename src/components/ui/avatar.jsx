/**
 * Файл: avatar.jsx
 * Компонент: Avatar - Аватар пользователя
 */

"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import "./avatar.css";

function Avatar({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={`avatar ${className}`.trim()}
      {...props}
    />
  );
}

function AvatarImage({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={`avatar-image ${className}`.trim()}
      {...props}
    />
  );
}

function AvatarFallback({ className = "", ...props }) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={`avatar-fallback ${className}`.trim()}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
