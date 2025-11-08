/**
 * Файл: NewCatalogPage.jsx
 * Описание: Страница каталога квартир
 * 
 * Назначение:
 * Полный каталог квартир с поиском, фильтрами, картой и модальными окнами.
 * Аналог страницы каталога с maxrealty24.ru
 * 
 * Содержит:
 * - Поисковую строку
 * - Расширенные фильтры (Sheet с боковой панелью)
 * - Переключатель вид: сетка/карта
 * - Сетку карточек квартир
 * - Интерактивную карту
 * - Модальное окно с деталями квартиры
 * 
 * Используется в: App.jsx при currentPage === 'catalog'
 * 
 * @param {Object} props - Пропсы компонента
 * @param {Function} props.onNavigate - Функция навигации
 */

import { useState } from "react";
import { SearchBar } from "../components/SearchBar.jsx";
import { AdvancedFilters } from "../components/AdvancedFilters.jsx";
import { MapView } from "../components/MapView.jsx";
import { ApartmentCard } from "../components/ApartmentCard.jsx";
import { ApartmentModal } from "../components/ApartmentModal.jsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../components/ui/sheet.jsx";
import { allApartments } from "../data/apartments.js";
import { toast } from "sonner@2.0.3";
import "./NewCatalogPage.css";

export function NewCatalogPage({ onNavigate }) {
  // Состояние: выбранная квартира для модального окна
  const [selectedApartment, setSelectedApartment] = useState(null);
  
  // Состояние: открыто ли модальное окно квартиры
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Состояние: открыта ли панель фильтров
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  
  // Состояние: вид отображения ('grid' - сетка, 'map' - карта)
  const [viewMode, setViewMode] = useState('grid');
  
  // Состояние: отфильтрованные квартиры
  const [filteredApartments, setFilteredApartments] = useState(allApartments);

  /**
   * Обработчик клика по карточке квартиры
   * Открывает модальное окно с деталями
   */
  const handleApartmentClick = (apartment) => {
    setSelectedApartment(apartment);
    setIsModalOpen(true);
  };

  /**
   * Обработчик бронирования квартиры
   * Показывает уведомление об успешном бронировании
   */
  const handleBooking = () => {
    toast.success('Заявка отправлена!', {
      description: 'Мы свяжемся с вами в ближайшее время для подтверждения бронирования.',
    });
  };

  /**
   * Обработчик применения фильтров
   * Фильтрует квартиры по заданным критериям
   */
  const handleApplyFilters = (filters) => {
    let filtered = [...allApartments];

    // Фильтр по цене
    if (filters.priceRange) {
      filtered = filtered.filter(apt => 
        apt.price >= filters.priceRange[0] && apt.price <= filters.priceRange[1]
      );
    }

    // Фильтр по количеству комнат
    if (filters.rooms && filters.rooms.length > 0) {
      filtered = filtered.filter(apt => filters.rooms.includes(apt.rooms));
    }

    // Фильтр по количеству гостей
    if (filters.guests) {
      filtered = filtered.filter(apt => apt.guests >= filters.guests);
    }

    // Фильтр по району
    if (filters.districts && filters.districts.length > 0) {
      filtered = filtered.filter(apt => filters.districts.includes(apt.location));
    }

    setFilteredApartments(filtered);
    setIsFiltersOpen(false);
  };

  return (
    <div className="catalog-page">
      {/* Заголовок */}
      <div className="catalog-header">
        <div className="container">
          <h1 className="catalog-title">Каталог квартир</h1>
          <p className="catalog-subtitle">
            Найдено {filteredApartments.length} квартир в Нижнем Новгороде
          </p>
        </div>
      </div>

      {/* Панель управления */}
      <div className="catalog-controls">
        <div className="container">
          {/* Поисковая строка */}
          <SearchBar />

          {/* Кнопки действий */}
          <div className="catalog-actions">
            {/* Кнопка открытия фильтров */}
            <button
              onClick={() => setIsFiltersOpen(true)}
              className="catalog-action-btn"
            >
              <svg className="catalog-action-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Фильтры
            </button>

            {/* Переключатель вида */}
            <div className="catalog-view-toggle">
              <button
                onClick={() => setViewMode('grid')}
                className={`catalog-view-btn ${viewMode === 'grid' ? 'catalog-view-btn-active' : ''}`}
              >
                <svg className="catalog-view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Сетка
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`catalog-view-btn ${viewMode === 'map' ? 'catalog-view-btn-active' : ''}`}
              >
                <svg className="catalog-view-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Карта
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Основной контент */}
      <div className="catalog-content">
        <div className="container">
          {/* Вид: Сетка */}
          {viewMode === 'grid' && (
            <div className="catalog-grid">
              {filteredApartments.map((apartment) => (
                <ApartmentCard
                  key={apartment.id}
                  {...apartment}
                  onClick={() => handleApartmentClick(apartment)}
                />
              ))}
            </div>
          )}

          {/* Вид: Карта */}
          {viewMode === 'map' && (
            <div className="catalog-map-container">
              <MapView apartments={filteredApartments} onApartmentClick={handleApartmentClick} />
            </div>
          )}

          {/* Сообщение если ничего не найдено */}
          {filteredApartments.length === 0 && (
            <div className="catalog-empty">
              <svg className="catalog-empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="catalog-empty-title">Квартиры не найдены</h3>
              <p className="catalog-empty-text">Попробуйте изменить параметры фильтров</p>
              <button
                onClick={() => {
                  setFilteredApartments(allApartments);
                  setIsFiltersOpen(false);
                }}
                className="catalog-empty-btn"
              >
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Панель фильтров (Sheet - боковая панель) */}
{/* 
  Панель фильтров (Sheet - боковая выдвижная панель)
  Используется для отображения расширенных фильтров на мобильных и десктопах.
  Sheet — кастомный компонент на основе @radix-ui/react-dialog.
  SheetHeader содержит заголовок и описание для доступности (a11y).
*/}
<Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
  <SheetContent side="left" className="catalog-filters-sheet">
    <SheetHeader>
      <SheetTitle>Фильтры</SheetTitle>
      {/* 
        SheetDescription — технически необязателен для работы, 
        но крайне рекомендуется для доступности (WCAG).
        Устраняет предупреждение в консоли от Radix UI и помогает 
        пользователям со скринридерами понять назначение панели.
      */}
      <SheetDescription>Настройте параметры поиска квартир</SheetDescription>
    </SheetHeader>
    <AdvancedFilters onApply={handleApplyFilters} onClose={() => setIsFiltersOpen(false)} />
  </SheetContent>
</Sheet>

      {/* Модальное окно квартиры */}
      <ApartmentModal
        apartment={selectedApartment}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedApartment(null);
        }}
        onBooking={handleBooking}
      />
    </div>
  );
}
