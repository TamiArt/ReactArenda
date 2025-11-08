/**
 * Файл: skeleton.jsx
 * Компонент: Skeleton - Скелетон загрузки
 * 
 * Назначение:
 * Плейсхолдер для отображения во время загрузки контента.
 * Создает эффект "скелета" с пульсирующей анимацией.
 * 
 * Где используется:
 * - NewCatalogPage: скелетоны карточек квартир во время загрузки
 * - SearchBar: скелетоны результатов поиска
 * - MapView: скелетон карты до полной загрузки
 * - Header: скелетон аватара пользователя
 * 
 * Поддерживаемые пропсы:
 * @param {string} className - Дополнительные CSS классы (для размеров и формы)
 * 
 * Примеры использования:
 * // Прямоугольный скелетон
 * <Skeleton className="h-32 w-full" />
 * 
 * // Круглый аватар
 * <Skeleton className="h-12 w-12 rounded-full" />
 * 
 * // Текстовая строка
 * <Skeleton className="h-4 w-3/4" />
 * 
 * // Скелетон карточки квартиры
 * <div className="space-y-2">
 *   <Skeleton className="h-48 w-full" />
 *   <Skeleton className="h-4 w-2/3" />
 *   <Skeleton className="h-4 w-1/2" />
 * </div>
 */

import "./skeleton.css";

/**
 * Компонент Skeleton
 * Создает пульсирующий плейсхолдер для загрузки
 */
function Skeleton({ className = "", ...props }) {
  return (
    <div
      data-slot="skeleton"
      className={`skeleton ${className}`.trim()}
      {...props}
    />
  );
}

export { Skeleton };
