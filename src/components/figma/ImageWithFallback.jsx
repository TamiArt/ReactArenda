/**
 * Файл: ImageWithFallback.jsx
 * Описание: Компонент изображения с fallback при ошибке загрузки
 * 
 * Назначение:
 * Отображает изображение и автоматически заменяет его на placeholder
 * в случае ошибки загрузки (неверный URL, сетевая ошибка и т.д.)
 * 
 * Использование:
 * <ImageWithFallback src="..." alt="..." className="..." />
 * 
 * Особенности:
 * - Автоматическая обработка ошибок загрузки изображений
 * - Отображение красивого SVG placeholder при ошибке
 * - Поддержка всех стандартных HTML атрибутов img
 * - Сохранение исходного URL в data-атрибуте для отладки
 * 
 * Используется в: 
 * - NewHomePage (фоновые изображения, изображения секций)
 * - ApartmentCard (фото квартир)
 * - ApartmentModal (галерея квартиры)
 * 
 * Зависимости:
 * - React (useState для управления состоянием ошибки)
 * - ImageWithFallback.css для стилей
 */

import { useState } from 'react';
import './ImageWithFallback.css';

/**
 * Base64 encoded SVG placeholder для ошибки загрузки изображения
 * Представляет собой простую иконку "изображение не найдено"
 * 
 * Визуально: Прямоугольник с горами и солнцем (универсальная иконка изображения)
 */
const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

/**
 * Компонент ImageWithFallback
 * 
 * @param {Object} props - Все стандартные HTML атрибуты элемента <img>
 * @param {string} props.src - URL изображения
 * @param {string} props.alt - Альтернативный текст
 * @param {string} props.className - CSS классы
 * @param {Object} props.style - Inline стили
 * @returns {JSX.Element} Изображение или placeholder при ошибке
 */
export default function ImageWithFallback(props) {
  // Состояние: произошла ли ошибка при загрузке изображения
  const [didError, setDidError] = useState(false);

  /**
   * Обработчик ошибки загрузки изображения
   * Вызывается автоматически браузером при onError событии
   */
  const handleError = () => {
    setDidError(true);
  };

  // Деструктуризация props для удобства
  const { src, alt, style, className, ...rest } = props;

  // Если произошла ошибка - показываем placeholder
  if (didError) {
    return (
      <div
        className={`image-fallback-container ${className || ''}`}
        style={style}
      >
        <div className="image-fallback-inner">
          <img 
            src={ERROR_IMG_SRC} 
            alt="Ошибка загрузки изображения" 
            {...rest} 
            data-original-url={src} 
          />
        </div>
      </div>
    );
  }

  // Обычное изображение с обработчиком ошибок
  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      style={style} 
      {...rest} 
      onError={handleError} 
    />
  );
}

// 👇 Явно задаём displayName — помогает в отладке и предотвращает потенциальные конфликты
ImageWithFallback.displayName = 'ImageWithFallback';