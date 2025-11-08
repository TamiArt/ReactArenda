/**
 * Файл: slider.jsx
 * Компонент: Slider - Ползунок (диапазон значений)
 * 
 * Назначение:
 * Интерактивный элемент для выбора значения или диапазона значений.
 * Поддерживает одиночное значение или диапазон (два ползунка).
 * 
 * Где используется:
 * - AdvancedFilters: выбор диапазона цен (от 1000 до 15000 ₽)
 *   Пользователь может двигать два ползунка для установки min и max цены
 * 
 * Возможности:
 * - Одиночный ползунок: одно значение (например, громкость)
 * - Диапазон: два ползунка для min/max значений
 * - Вертикальная и горизонтальная ориентация
 * - Клавиатурная навигация (стрелки)
 * - Disabled состояние
 * 
 * Поддерживаемые пропсы:
 * @param {number[]} value - Текущее значение (контролируемый режим)
 * @param {number[]} defaultValue - Начальное значение (неконтролируемый)
 * @param {number} min - Минимальное значение (по умолчанию 0)
 * @param {number} max - Максимальное значение (по умолчанию 100)
 * @param {number} step - Шаг изменения (например, 500 для цен)
 * @param {function} onValueChange - Обработчик изменения значения
 * @param {boolean} disabled - Отключенное состояние
 * @param {string} orientation - Ориентация: "horizontal" или "vertical"
 * 
 * Примеры использования:
 * // Одиночное значение
 * <Slider min={0} max={100} value={[50]} />
 * 
 * // Диапазон значений (цена)
 * <Slider 
 *   min={1000} 
 *   max={15000} 
 *   step={500}
 *   value={[3000, 8000]}
 *   onValueChange={(value) => setPriceRange(value)}
 * />
 * 
 * Зависимости:
 * - @radix-ui/react-slider: базовая логика ползунка
 */

"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import "./slider.css";

/**
 * Компонент Slider
 * Создает интерактивный ползунок для выбора значений
 */
function Slider({
  className = "",
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}) {
  /**
   * Вычисление массива значений для отображения ползунков
   * Если value/defaultValue - массив, используем его
   * Иначе создаем массив [min, max] для диапазона
   */
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  );

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={`slider ${className}`.trim()}
      {...props}
    >
      {/* Трек (линия) ползунка */}
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="slider-track"
      >
        {/* Заполненная часть трека (между ползунками) */}
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="slider-range"
        />
      </SliderPrimitive.Track>
      
      {/* Генерация ползунков (Thumb) - по количеству значений */}
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="slider-thumb"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
