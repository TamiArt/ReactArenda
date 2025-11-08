/**
 * Файл: form.jsx
 * Компонент: Form - Формы с валидацией
 * 
 * Назначение:
 * Обертки для форм с react-hook-form и zod валидацией.
 * 
 * Примечание:
 * Требует: npm install react-hook-form@7.55.0 @hookform/resolvers zod
 */

"use client";

import * as React from "react";
import "./form.css";

// Базовая реализация без react-hook-form
function Form({ children, onSubmit, ...props }) {
  return (
    <form onSubmit={onSubmit} {...props}>
      {children}
    </form>
  );
}

function FormField({ children, ...props }) {
  return <div className="form-field" {...props}>{children}</div>;
}

function FormItem({ className = "", ...props }) {
  return (
    <div
      className={`form-item ${className}`.trim()}
      {...props}
    />
  );
}

function FormLabel({ className = "", ...props }) {
  return (
    <label
      className={`form-label ${className}`.trim()}
      {...props}
    />
  );
}

function FormControl({ className = "", ...props }) {
  return (
    <div
      className={`form-control ${className}`.trim()}
      {...props}
    />
  );
}

function FormDescription({ className = "", ...props }) {
  return (
    <p
      className={`form-description ${className}`.trim()}
      {...props}
    />
  );
}

function FormMessage({ className = "", children, ...props }) {
  return (
    <p
      className={`form-message ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

export {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
};
