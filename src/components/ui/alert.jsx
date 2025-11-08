/**
 * Файл: alert.jsx
 * Компонент: Alert - Уведомление/оповещение
 */

import * as React from "react";
import "./alert.css";

function Alert({ className = "", variant = "default", ...props }) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={`alert alert-${variant} ${className}`.trim()}
      {...props}
    />
  );
}

function AlertTitle({ className = "", ...props }) {
  return (
    <div
      data-slot="alert-title"
      className={`alert-title ${className}`.trim()}
      {...props}
    />
  );
}

function AlertDescription({ className = "", ...props }) {
  return (
    <div
      data-slot="alert-description"
      className={`alert-description ${className}`.trim()}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
