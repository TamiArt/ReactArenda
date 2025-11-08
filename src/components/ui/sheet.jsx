/**
 * Файл: sheet.jsx
 * Компонент: Sheet - Боковая выдвижная панель
 * 
 * Назначение:
 * Боковая панель, которая выдвигается с края экрана.
 * Используется для дополнительного контента, фильтров, меню.
 * 
 * Где используется:
 * - NewCatalogPage: панель расширенных фильтров (AdvancedFilters)
 * - Мобильное меню навигации
 * - Боковые панели с настройками
 * 
 * Структура Sheet:
 * <Sheet open={isOpen} onOpenChange={setIsOpen}>
 *   <SheetTrigger>Кнопка открытия</SheetTrigger>
 *   <SheetContent side="left|right|top|bottom">
 *     <SheetHeader>
 *       <SheetTitle>Заголовок</SheetTitle>
 *       <SheetDescription>Описание</SheetDescription>
 *     </SheetHeader>
 *     <div>Основной контент</div>
 *     <SheetFooter>
 *       <Button>Действие</Button>
 *     </SheetFooter>
 *   </SheetContent>
 * </Sheet>
 * 
 * Поддерживаемые пропсы:
 * @param {boolean} open - Открыта ли панель
 * @param {function} onOpenChange - Обработчик изменения состояния
 * @param {string} side - Сторона появления: "left", "right", "top", "bottom"
 * @param {string} className - Дополнительные CSS классы
 * 
 * Зависимости:
 * - @radix-ui/react-dialog: базовая логика (Sheet использует Dialog API)
 * - lucide-react: иконка закрытия (X)
 */

"use client";

import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
import "./sheet.css";

/**
 * Sheet - Корневой компонент боковой панели
 */
function Sheet({ ...props }) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

/**
 * SheetTrigger - Элемент, который открывает панель при клике
 */
// function SheetTrigger({ ...props }) {
//   return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
// }
const SheetTrigger = React.forwardRef(({ ...props }, ref) => {
  return <SheetPrimitive.Trigger ref={ref} data-slot="sheet-trigger" {...props} />;
});
SheetTrigger.displayName = "SheetTrigger";

/**
 * SheetClose - Элемент для закрытия панели
 */
// function SheetClose({ ...props }) {
//   return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
// }
const SheetClose = React.forwardRef(({ ...props }, ref) => {
  return <SheetPrimitive.Close ref={ref} data-slot="sheet-close" {...props} />;
});
SheetClose.displayName = "SheetClose";

/**
 * SheetPortal - Портал для рендера панели вне DOM иерархии
 */
function SheetPortal({ ...props }) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

/**
 * SheetOverlay - Затемненный фон за панелью
 */
// Обёртка над SheetPrimitive.Overlay с поддержкой ref

const SheetOverlay = React.forwardRef(({ className = "", ...props }, ref) => {
  return (
    <SheetPrimitive.Overlay
      ref={ref} // 👈 передаём ref дальше внутрь Radix-компонента
      data-slot="sheet-overlay"
      className={`sheet-overlay ${className}`.trim()}
      {...props}
    />
  );
});
SheetOverlay.displayName = "SheetOverlay"; // Для отладки в React DevTools

/**
 * SheetContent - Основной контент боковой панели
 * @param {string} side - Сторона появления: "left", "right", "top", "bottom"
 */
// Обёртка над SheetPrimitive.Content с поддержкой ref
const SheetContent = React.forwardRef(
  ({ className = "", children, side = "right", ...props }, ref) => {
  // Формируем классы на основе стороны появления
    const sideClasses = `sheet-content sheet-content-${side}`;
    
    return (
      <SheetPortal>
        <SheetOverlay />
        <SheetPrimitive.Content
          ref={ref} // 👈 передаём ref дальше
          data-slot="sheet-content"
          className={`${sideClasses} ${className}`.trim()}
          {...props}
        >
        {children}
        {/* Кнопка закрытия */}
          <SheetPrimitive.Close className="sheet-close-button">
            <XIcon className="sheet-close-icon" />
            <span className="sr-only">Закрыть</span>
          </SheetPrimitive.Close>
        </SheetPrimitive.Content>
      </SheetPortal>
    );
  }
);
SheetContent.displayName = "SheetContent";

/**
 * SheetHeader - Шапка боковой панели
 */
function SheetHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="sheet-header"
      className={`sheet-header ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * SheetFooter - Подвал боковой панели
 */
function SheetFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="sheet-footer"
      className={`sheet-footer ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * SheetTitle - Заголовок боковой панели
 */
function SheetTitle({ className = "", ...props }) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={`sheet-title ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * SheetDescription - Описание боковой панели
 */
function SheetDescription({ className = "", ...props }) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={`sheet-description ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
