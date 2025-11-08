/**
 * Файл: button.jsx
 * Компонент: Button - Универсальная кнопка
 * 
 * Назначение:
 * Базовый UI компонент для создания кнопок с различными стилями и размерами.
 * Используется во всех интерактивных элементах сайта.
 * 
 * Где используется:
 * - Header: кнопки "Войти" и "Разместить объявление"
 * - HeroSection: большая кнопка "Найти квартиру"
 * - FilterSection: кнопка с иконкой фильтров
 * - ApartmentModal: кнопки "Забронировать", "Отмена"
 * - AdvancedFilters: кнопки применения фильтров
 * 
 * Поддерживаемые пропсы:
 * @param {string} variant - Вариант стиля:
 *   - "default" (по умолчанию): основная кнопка с градиентом primary
 *   - "destructive": красная кнопка для опасных действий
 *   - "outline": контурная кнопка с прозрачным фоном
 *   - "secondary": вторичная кнопка
 *   - "ghost": прозрачная кнопка, фон только при hover
 *   - "link": кнопка-ссылка с подчеркиванием
 * @param {string} size - Размер кнопки:
 *   - "default" (по умолчанию): стандартная высота 36px
 *   - "sm": маленькая 32px
 *   - "lg": большая 40px
 *   - "icon": квадратная для иконок 36x36px
 * @param {boolean} asChild - Если true, рендерит дочерний элемент вместо <button>
 * @param {string} className - Дополнительные CSS классы
 * @param {boolean} disabled - Отключенное состояние
 * @param {function} onClick - Обработчик клика
 * 
 * Зависимости:
 * - @radix-ui/react-slot: для рендера как другой элемент (например, <a>)
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import "./button.css";

/**
 * Компонент Button
 * Создает кнопку с заданным стилем и размером
 */
function Button({
  className = "",
  variant = "default",
  size = "default",
  asChild = false,
  disabled = false,
  ...props
}) {
  // Если asChild=true, используем Slot для рендера дочернего элемента
  // Это позволяет превратить <Button asChild><a href="...">Текст</a></Button> в <a> с стилями кнопки
  const Comp = asChild ? Slot : "button";

  // Формируем классы для кнопки на основе variant и size
  const buttonClasses = [
    "button",
    `button-${variant}`,
    `button-${size}`,
    className
  ].filter(Boolean).join(" ");

  return (
    <Comp
      data-slot="button"
      className={buttonClasses}
      disabled={disabled}
      {...props}
    />
  );
}

export { Button };
