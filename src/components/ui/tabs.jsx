/**
 * Файл: tabs.jsx
 * Компонент: Tabs - Вкладки
 * 
 * Назначение:
 * Набор вкладок для переключения между разными разделами контента.
 * Только один раздел активен одновременно.
 * 
 * Где используется:
 * - ApartmentModal: вкладки "Описание", "Удобства", "Отзывы", "Правила"
 * - NewCatalogPage: переключение между "Список" и "Карта"
 * - Профиль пользователя: "Мои бронирования", "Избранное", "Настройки"
 * 
 * Структура Tabs:
 * <Tabs defaultValue="tab1">
 *   <TabsList>
 *     <TabsTrigger value="tab1">Вкладка 1</TabsTrigger>
 *     <TabsTrigger value="tab2">Вкладка 2</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="tab1">Контент 1</TabsContent>
 *   <TabsContent value="tab2">Контент 2</TabsContent>
 * </Tabs>
 * 
 * Поддерживаемые пропсы:
 * @param {string} defaultValue - Начально активная вкладка
 * @param {string} value - Контролируемое состояние
 * @param {function} onValueChange - Обработчик изменения вкладки
 * @param {string} orientation - Ориентация: "horizontal" или "vertical"
 * 
 * Зависимости:
 * - @radix-ui/react-tabs: базовая логика вкладок
 */

"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import "./tabs.css";

/**
 * Tabs - Корневой компонент вкладок
 */
function Tabs({ className = "", ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={`tabs ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * TabsList - Список вкладок (панель переключения)
 */
function TabsList({ className = "", ...props }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={`tabs-list ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * TabsTrigger - Кнопка вкладки
 */
function TabsTrigger({ className = "", ...props }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={`tabs-trigger ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * TabsContent - Контент вкладки
 */
function TabsContent({ className = "", ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={`tabs-content ${className}`.trim()}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
