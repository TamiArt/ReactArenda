/**
 * Файл: ApartmentModal.jsx
 * Описание: Модальное окно с деталями квартиры
 * 
 * Назначение:
 * Полноэкранное модальное окно для просмотра детальной информации о квартире.
 * Содержит галерею фото, описание, удобства и форму бронирования.
 * 
 * Содержит:
 * - Галерея изображений с навигацией и миниатюрами
 * - Название, рейтинг, локация
 * - Характеристики (гости, комнаты)
 * - Описание квартиры
 * - Список удобств
 * - Форма бронирования (даты, гости, кнопка)
 * 
 * Используется в: NewCatalogPage, NewHomePage
 * 
 * @param {Object} props - Пропсы компонента
 * @param {Object} props.apartment - Данные квартиры
 * @param {boolean} props.isOpen - Открыто ли окно
 * @param {Function} props.onClose - Обработчик закрытия
 * @param {Function} props.onBooking - Обработчик бронирования
 */

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog.jsx";
import ImageWithFallback from "./figma/ImageWithFallback.jsx";
import "./ApartmentModal.css";

export function ApartmentModal({ apartment, isOpen, onClose, onBooking }) {
  // Состояние: индекс выбранного изображения в галерее
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // Состояние: дата заезда
  const [checkInDate, setCheckInDate] = useState("");
  
  // Состояние: дата выезда
  const [checkOutDate, setCheckOutDate] = useState("");
  
  // Состояние: количество гостей (по умолчанию 2)
  const [guestsCount, setGuestsCount] = useState(2);

  // Если квартира не выбрана, ничего не отображаем
  if (!apartment) return null;

  // Галерея изображений (если нет дополнительных, используем основное)
  const images = apartment.images || [apartment.image];

  // Удобства (если не заданы, используем стандартные)
  const amenities = apartment.amenities || [
    "Wi-Fi",
    "Кухня",
    "Стиральная машина",
    "Телевизор",
    "Кондиционер",
    "Фен",
    "Утюг",
    "Постельное белье",
  ];

  // Описание (если не задано, генерируем стандартное)
  const description = apartment.description || 
    `Уютная ${apartment.rooms}-комнатная квартира в ${apartment.location}. Идеально подходит для комфортного проживания ${apartment.guests} гостей. Вся необходимая мебель и техника, свежий ремонт, удобное расположение.`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="apartment-modal-content">
        {/* Скрытые заголовки для доступности (screen readers) */}
        <DialogTitle className="sr-only">{apartment.title}</DialogTitle>
        <DialogDescription className="sr-only">
          Детальная информация о квартире: {apartment.rooms} комнаты, {apartment.guests} гостей, {apartment.price.toLocaleString()} ₽ за сутки
        </DialogDescription>
        
        {/* Кнопка закрытия модального окна */}
        <button onClick={onClose} className="apartment-modal-close">
          <svg className="apartment-modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Галерея изображений */}
        <div className="apartment-modal-gallery">
          {/* Основное изображение */}
          <div className="apartment-modal-gallery-main">
            <ImageWithFallback
              src={images[selectedImageIndex]}
              alt={apartment.title}
              className="apartment-modal-gallery-image"
            />
          </div>

          {/* Миниатюры (если больше одного изображения) */}
          {images.length > 1 && (
            <div className="apartment-modal-gallery-thumbs">
              {images.slice(0, 5).map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`apartment-modal-gallery-thumb ${
                    selectedImageIndex === index ? 'apartment-modal-gallery-thumb-active' : ''
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`Фото ${index + 1}`}
                    className="apartment-modal-gallery-thumb-image"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Кнопки навигации (если больше одного изображения) */}
          {images.length > 1 && (
            <>
              {/* Кнопка "Назад" */}
              <button
                onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                className="apartment-modal-gallery-prev"
              >
                <svg className="apartment-modal-gallery-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              {/* Кнопка "Вперед" */}
              <button
                onClick={() => setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                className="apartment-modal-gallery-next"
              >
                <svg className="apartment-modal-gallery-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Основной контент */}
        <div className="apartment-modal-body">
          <div className="apartment-modal-info">
            
            {/* Заголовок и рейтинг */}
            <div className="apartment-modal-header">
              {/* Бейдж (если есть) */}
              {apartment.badge && (
                <span className="apartment-modal-badge">{apartment.badge}</span>
              )}
              
              {/* Название квартиры */}
              <h2 className="apartment-modal-title">{apartment.title}</h2>
              
              {/* Рейтинг и локация */}
              <div className="apartment-modal-meta">
                <div className="apartment-modal-rating">
                  <svg className="apartment-modal-rating-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>{apartment.rating}</span>
                  <span>({apartment.reviews})</span>
                </div>
                <span>•</span>
                <span className="apartment-modal-location">{apartment.location}</span>
              </div>
            </div>

            {/* Характеристики */}
            <div className="apartment-modal-characteristics">
              <div className="apartment-modal-characteristic">
                <svg className="apartment-modal-characteristic-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>{apartment.guests} гостей</span>
              </div>
              <div className="apartment-modal-characteristic">
                <svg className="apartment-modal-characteristic-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>{apartment.rooms} комнаты</span>
              </div>
            </div>

            {/* Описание */}
            <div className="apartment-modal-section">
              <h3 className="apartment-modal-section-title">Описание</h3>
              <p className="apartment-modal-description">{description}</p>
            </div>

            {/* Удобства */}
            <div className="apartment-modal-section">
              <h3 className="apartment-modal-section-title">Удобства</h3>
              <div className="apartment-modal-amenities">
                {amenities.map((amenity, index) => (
                  <div key={index} className="apartment-modal-amenity">
                    <svg className="apartment-modal-amenity-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Форма бронирования */}
          <div className="apartment-modal-booking">
            <div className="apartment-modal-booking-price">
              <div className="apartment-modal-booking-price-value">
                {apartment.price.toLocaleString()} ₽
              </div>
              <div className="apartment-modal-booking-price-label">за сутки</div>
            </div>

            {/* Поля формы */}
            <div className="apartment-modal-booking-form">
              {/* Дата заезда */}
              <div className="apartment-modal-booking-field">
                <label className="apartment-modal-booking-label">Заезд</label>
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="apartment-modal-booking-input"
                  style={{ colorScheme: 'light' }}
                />
              </div>
              
              {/* Дата выезда */}
              <div className="apartment-modal-booking-field">
                <label className="apartment-modal-booking-label">Выезд</label>
                <input
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="apartment-modal-booking-input"
                  style={{ colorScheme: 'light' }}
                />
              </div>
              
              {/* Количество гостей */}
              <div className="apartment-modal-booking-field">
                <label className="apartment-modal-booking-label">Гости</label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="apartment-modal-booking-select"
                >
                  {Array.from({ length: apartment.guests }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'гость' : 'гостя'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Кнопка бронирования */}
            <button
              onClick={() => {
                onBooking();
                onClose();
              }}
              className="apartment-modal-booking-button"
            >
              Забронировать
            </button>

            {/* Информация об отмене */}
            <div className="apartment-modal-booking-info">
              Бесплатная отмена в течение 24 часов
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
