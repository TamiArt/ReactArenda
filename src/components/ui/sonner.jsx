/**
 * Файл: sonner.jsx
 * Компонент: Toaster - Toast уведомления (Sonner)
 * 
 * Назначение:
 * Всплывающие уведомления (toast) в углу экрана.
 * Используется для информирования пользователя о действиях.
 * 
 * Где используется:
 * - Успешное бронирование квартиры
 * - Добавление в избранное
 * - Ошибки при отправке форм
 * - Копирование ссылки
 * 
 * Примечание:
 * Требует библиотеку 'sonner': npm install sonner
 * 
 * Пример использования:
 * import { toast } from "sonner";
 * 
 * toast.success("Квартира добавлена в избранное!");
 * toast.error("Ошибка при бронировании");
 * toast.info("Проверьте почту");
 */

"use client";

import * as React from "react";
import "./sonner.css";

// Заглушка для Toaster
// Для полной функциональности установите: npm install sonner@2.0.3
// И используйте: import { Toaster } from "sonner"

function Toaster({ ...props }) {
  return (
    <div
      data-slot="toaster"
      className="toaster"
      {...props}
    />
  );
}

// Функция toast для вызова уведомлений
export const toast = {
  success: (message) => {
    console.log("✅ Success:", message);
    // Здесь должна быть реализация с sonner
  },
  error: (message) => {
    console.error("❌ Error:", message);
    // Здесь должна быть реализация с sonner
  },
  info: (message) => {
    console.info("ℹ️ Info:", message);
    // Здесь должна быть реализация с sonner
  },
  warning: (message) => {
    console.warn("⚠️ Warning:", message);
    // Здесь должна быть реализация с sonner
  },
};

export { Toaster };
