/**
 * Файл: FilterSection.jsx
 * Описание: Панель фильтров и сортировки
 * 
 * Назначение:
 * Панель с популярными фильтрами и сортировкой для каталога квартир.
 * Позволяет быстро отфильтровать квартиры по основным критериям.
 * 
 * Содержит:
 * - Популярные фильтры в виде бейджей
 * - Выпадающий список для сортировки
 * - Кнопку расширенных фильтров
 * - Адаптивная верстка (мобильные + десктоп)
 * 
 * Используется в: NewCatalogPage, HomePage
 * 
 * Фильтры:
 * - Вся квартира
 * - Wi-Fi
 * - Кухня
 * - Стиральная машина
 * - Парковка
 * - Кондиционер
 */

import { Button } from "./ui/button.jsx";
import { Badge } from "./ui/badge.jsx";
import "./FilterSection.css";

// Иконка слайдеров (настройки фильтров)
const SlidersIcon = () => (
  <svg className="filter-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
  </svg>
);

// Иконка стрелки вниз
const ChevronDownIcon = () => (
  <svg className="filter-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

/**
 * Компонент FilterSection
 * Панель быстрых фильтров и сортировки
 */
export function FilterSection() {
  // Массив популярных фильтров
  const popularFilters = [
    "Вся квартира",
    "Wi-Fi",
    "Кухня",
    "Стиральная машина",
    "Парковка",
    "Кондиционер",
  ];

  return (
    <div className="filter-section">
      <div className="container">
        
        {/* Основной контейнер */}
        <div className="filter-section-content">
          
          {/* Блок популярных фильтров */}
          <div className="filter-badges">
            {popularFilters.map((filter) => (
              <Badge
                key={filter}
                variant="outline"
                className="filter-badge"
              >
                {filter}
              </Badge>
            ))}
          </div>

          {/* Блок сортировки и кнопки фильтров */}
          <div className="filter-controls">
            
            {/* Выпадающий список сортировки */}
            <div className="filter-sort-wrapper">
              <select 
                defaultValue="popular"
                className="filter-sort-select"
              >
                <option value="popular">Популярные</option>
                <option value="price-low">Цена: по возрастанию</option>
                <option value="price-high">Цена: по убыванию</option>
                <option value="rating">Высокий рейтинг</option>
                <option value="new">Новые объявления</option>
              </select>
              {/* Иконка стрелки */}
              <div className="filter-sort-icon">
                <ChevronDownIcon />
              </div>
            </div>

            {/* Кнопка расширенных фильтров */}
            <Button 
              variant="outline" 
              size="icon" 
              className="filter-advanced-btn"
              aria-label="Открыть фильтры"
            >
              <SlidersIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
