/**
 * Файл: dialog.jsx
 * Компонент: Dialog - Модальное окно
 * 
 * Назначение:
 * Модальное диалоговое окно для отображения важного контента поверх основного интерфейса.
 * Блокирует взаимодействие с остальной частью страницы пока открыто.
 * 
 * Где используется:
 * - ApartmentModal: детальная информация о квартире с фото и формой бронирования
 * - Формы регистрации/входа
 * - Подтверждение действий
 * - Просмотр галерей изображений
 * 
 * Структура Dialog:
 * <Dialog open={isOpen} onOpenChange={setIsOpen}>
 *   <DialogTrigger>Кнопка открытия</DialogTrigger>
 *   <DialogContent>
 *     <DialogHeader>
 *       <DialogTitle>Заголовок</DialogTitle>
 *       <DialogDescription>Описание</DialogDescription>
 *     </DialogHeader>
 *     <div>Основной контент</div>
 *     <DialogFooter>
 *       <Button>Действие</Button>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 * 
 * Поддерживаемые пропсы:
 * @param {boolean} open - Открыто ли модальное окно
 * @param {function} onOpenChange - Обработчик изменения состояния открытия
 * @param {string} className - Дополнительные CSS классы
 * @param {React.ReactNode} children - Дочерние элементы
 * 
 * Зависимости:
 * - @radix-ui/react-dialog: базовая логика модального окна
 * - lucide-react: иконка закрытия (X)
 */

"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
import "./dialog.css";

/**
 * Dialog - Корневой компонент модального окна
 * Управляет состоянием открытия/закрытия
 */
function Dialog({ ...props }) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

/**
 * DialogTrigger - Элемент, который открывает диалог при клике
 * Обычно это кнопка
 */
function DialogTrigger({ ...props }) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

/**
 * DialogPortal - Портал для рендера диалога вне DOM иерархии
 * Автоматически используется внутри DialogContent
 */
function DialogPortal({ ...props }) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

/**
 * DialogClose - Элемент для закрытия диалога
 * Можно использовать для кастомных кнопок закрытия
 */
function DialogClose({ ...props }) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/**
 * DialogOverlay - Затемненный фон за модальным окном
 * Автоматически используется внутри DialogContent
 */
const DialogOverlay = React.forwardRef(({ className = "", ...props }, ref) => {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      data-slot="dialog-overlay"
      className={`dialog-overlay ${className}`.trim()}
      {...props}
    />
  );
});
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

/**
 * DialogContent - Основной контент модального окна
 * Содержит оверлей, само окно и кнопку закрытия
 */
function DialogContent({ className = "", children, ...props }) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={`dialog-content ${className}`.trim()}
        {...props}
      >
        {children}
        {/* Кнопка закрытия в правом верхнем углу */}
        <DialogPrimitive.Close className="dialog-close-button">
          <XIcon />
          <span className="sr-only">Закрыть</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

/**
 * DialogHeader - Шапка модального окна
 * Содержит заголовок и описание
 */
function DialogHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="dialog-header"
      className={`dialog-header ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DialogFooter - Подвал модального окна
 * Содержит кнопки действий (Отмена, Сохранить и т.д.)
 */
function DialogFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="dialog-footer"
      className={`dialog-footer ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DialogTitle - Заголовок модального окна
 * Важен для доступности (озвучивается screen readers)
 */
function DialogTitle({ className = "", ...props }) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={`dialog-title ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * DialogDescription - Описание модального окна
 * Дополнительный текст под заголовком
 */
function DialogDescription({ className = "", ...props }) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={`dialog-description ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
