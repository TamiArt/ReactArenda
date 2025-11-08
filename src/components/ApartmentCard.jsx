/**
 * Файл: ApartmentCard.jsx
 * Описание: Карточка квартиры для отображения в каталоге
 * 
 * Назначение:
 * Компонент карточки квартиры с фото, названием, ценой, рейтингом.
 * Используется в сетке каталога для отображения доступных квартир.
 * 
 * Содержит:
 * - Изображение квартиры с hover эффектом
 * - Бейдж для специальных предложений (Популярное, Премиум, Новинка)
 * - Кнопка "Избранное" с иконкой сердца
 * - Название и локация
 * - Рейтинг и количество отзывов
 * - Информация о комнатах и гостях
 * - Цена за ночь
 * 
 * Используется в: NewCatalogPage, NewHomePage
 * 
 * @param {Object} props - Пропсы компонента
 * @param {number} props.id - ID квартиры
 * @param {string} props.image - URL изображения
 * @param {string} props.title - Название квартиры
 * @param {string} props.location - Адрес/район
 * @param {number} props.price - Цена за сутки
 * @param {number} props.rating - Рейтинг (0-5)
 * @param {number} props.reviews - Количество отзывов
 * @param {number} props.guests - Количество гостей
 * @param {number} props.rooms - Количество комнат
 * @param {string} props.badge - Бейдж (опционально)
 * @param {Function} props.onClick - Обработчик клика
 */

import { Card } from "./ui/card.jsx";
import { Badge } from "./ui/badge.jsx";
import ImageWithFallback from "./figma/ImageWithFallback.jsx";
import "./ApartmentCard.css";

// Иконка звезды (рейтинг)
const StarIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// Иконка маркера на карте (локация)
const MapPinIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Иконка группы людей (гости)
const UsersIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

// Иконка домика (комнаты)
const HomeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

// Иконка сердца (избранное)
const HeartIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

/**
 * Компонент ApartmentCard
 * Отображает карточку квартиры с всей необходимой информацией
 */
export function ApartmentCard({
  image,
  title,
  location,
  price,
  rating,
  reviews,
  guests,
  rooms,
  badge,
  onClick,
}) {
  return (
    <Card onClick={onClick} className="apartment-card">
      
      {/* Контейнер изображения */}
      <div className="apartment-card-image-wrapper">
        {/* Изображение с эффектом увеличения при hover */}
        <ImageWithFallback
          src={image}
          alt={title}
          className="apartment-card-image"
        />
        
        {/* Бейдж в левом верхнем углу (если есть) */}
        {badge && (
          <Badge className="apartment-card-badge">
            {badge}
          </Badge>
        )}
        
        {/* Кнопка "Избранное" в правом верхнем углу */}
        <button
          className="apartment-card-favorite"
          aria-label="Добавить в избранное"
          onClick={(e) => {
            e.stopPropagation(); // Предотвращаем открытие модального окна
          }}
        >
          <HeartIcon className="apartment-card-favorite-icon" />
        </button>
      </div>

      {/* Контент карточки */}
      <div className="apartment-card-content">
        
        {/* Верхняя строка: название и рейтинг */}
        <div className="apartment-card-header">
          {/* Название */}
          <h3 className="apartment-card-title">{title}</h3>
          
          {/* Рейтинг */}
          <div className="apartment-card-rating">
            <StarIcon className="apartment-card-rating-icon" />
            <span className="apartment-card-rating-value">{rating}</span>
            <span className="apartment-card-rating-count">({reviews})</span>
          </div>
        </div>

        {/* Локация */}
        <div className="apartment-card-location">
          <MapPinIcon className="apartment-card-location-icon" />
          <span className="apartment-card-location-text">{location}</span>
        </div>

        {/* Информация о комнатах и гостях */}
        <div className="apartment-card-info">
          {/* Комнаты */}
          <div className="apartment-card-info-item">
            <HomeIcon className="apartment-card-info-icon" />
            <span>{rooms} комн.</span>
          </div>
          {/* Гости */}
          <div className="apartment-card-info-item">
            <UsersIcon className="apartment-card-info-icon" />
            <span>до {guests} гостей</span>
          </div>
        </div>

        {/* Цена */}
        <div className="apartment-card-price-wrapper">
          <span className="apartment-card-price">{price.toLocaleString('ru-RU')} ₽</span>
          <span className="apartment-card-price-label">/ ночь</span>
        </div>
      </div>
    </Card>
  );
}
