/**
 * Файл: accordion.jsx
 * Компонент: Accordion - Аккордеон (раскрывающиеся списки)
 * 
 * Назначение:
 * Вертикальный стек раскрывающихся секций контента.
 * Позволяет показать/скрыть разделы по клику на заголовок.
 * 
 * Где используется:
 * - FAQ секция: вопросы-ответы
 * - ApartmentModal: дополнительная информация (Правила, Удобства, Отзывы)
 * - AdvancedFilters: группы фильтров (Удобства, Районы и т.д.)
 * - Footer: группы ссылок на мобильных устройствах
 * 
 * Структура Accordion:
 * <Accordion type="single" collapsible>
 *   <AccordionItem value="item-1">
 *     <AccordionTrigger>Заголовок 1</AccordionTrigger>
 *     <AccordionContent>Контент 1</AccordionContent>
 *   </AccordionItem>
 *   <AccordionItem value="item-2">
 *     <AccordionTrigger>Заголовок 2</AccordionTrigger>
 *     <AccordionContent>Контент 2</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * 
 * Поддерживаемые пропсы:
 * @param {string} type - Тип: "single" (один открыт) или "multiple" (несколько)
 * @param {boolean} collapsible - Можно ли закрыть все элементы (для type="single")
 * @param {string} defaultValue - Начально открытый элемент
 * @param {string} value - Контролируемое состояние
 * @param {function} onValueChange - Обработчик изменения
 * 
 * Зависимости:
 * - @radix-ui/react-accordion: базовая логика аккордеона
 * - lucide-react: иконка стрелки (ChevronDownIcon)
 */

"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "lucide-react";
import "./accordion.css";

/**
 * Accordion - Корневой компонент аккордеона
 */
function Accordion({ ...props }) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

/**
 * AccordionItem - Отдельный элемент аккордеона
 */
function AccordionItem({ className = "", ...props }) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={`accordion-item ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * AccordionTrigger - Кнопка-заголовок для раскрытия/скрытия
 */
function AccordionTrigger({ className = "", children, ...props }) {
  return (
    <AccordionPrimitive.Header className="accordion-header">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={`accordion-trigger ${className}`.trim()}
        {...props}
      >
        {children}
        <ChevronDownIcon className="accordion-icon" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

/**
 * AccordionContent - Раскрывающийся контент
 */
function AccordionContent({ className = "", children, ...props }) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="accordion-content"
      {...props}
    >
      <div className={`accordion-content-inner ${className}`.trim()}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
