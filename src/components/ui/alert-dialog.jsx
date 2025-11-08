/**
 * Файл: alert-dialog.jsx
 * Компонент: AlertDialog - Диалог подтверждения
 * 
 * Назначение:
 * Модальное окно для подтверждения важных действий (удаление, выход и т.д.)
 * 
 * Где используется:
 * - Удаление бронирования
 * - Выход из аккаунта
 * - Подтверждение отмены бронирования
 */

"use client";

import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import "./alert-dialog.css";

function AlertDialog({ ...props }) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger({ ...props }) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

function AlertDialogPortal({ ...props }) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
}

function AlertDialogOverlay({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={`alert-dialog-overlay ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogContent({ className = "", ...props }) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={`alert-dialog-content ${className}`.trim()}
        {...props}
      />
    </AlertDialogPortal>
  );
}

function AlertDialogHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={`alert-dialog-header ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={`alert-dialog-footer ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogTitle({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={`alert-dialog-title ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogDescription({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={`alert-dialog-description ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogAction({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Action
      className={`button button-default ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDialogCancel({ className = "", ...props }) {
  return (
    <AlertDialogPrimitive.Cancel
      className={`button button-outline ${className}`.trim()}
      {...props}
    />
  );
}

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};
