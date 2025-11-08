/**
 * Файл: ReviewsSection.jsx
 * Описание: Секция отзывов клиентов
 * 
 * Назначение:
 * Отображает отзывы клиентов в виде сетки карточек.
 * Показывает реальные истории использования сервиса.
 * 
 * Содержит:
 * - Заголовок секции
 * - Сетку карточек с отзывами (3 колонки на десктопе)
 * - Аватары пользователей с инициалами
 * - Звездный рейтинг
 * - Иконки кавычек
 * - Кнопка "Читать все отзывы"
 * 
 * Используется в: NewHomePage
 * 
 * Отзывы включают:
 * - Имя и город автора
 * - Рейтинг (звезды)
 * - Текст отзыва
 * - Цветной аватар с инициалами
 */

import { useState } from "react";
import "./ReviewsSection.css";

// Иконка звезды (заполненная)
const StarIcon = () => (
  <svg className="review-star" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// Иконка кавычек (декоративная)
const QuoteIcon = () => (
  <svg className="review-quote" fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
  </svg>
);

/**
 * Массив отзывов
 * В реальном приложении это будут данные из API
 */
const reviews = [
  {
    id: 1,
    name: "Анна Смирнова",
    location: "Санкт-Петербург",
    rating: 5,
    text: "Приехала на выходные посмотреть Кремль. Квартира оказалась в 5 минутах от него! Невероятно уютно, вид на Волгу из окна. Хозяин посоветовал лучшие рестораны. Обязательно вернусь!",
    initials: "АС",
    colorClass: "review-avatar-color-1",
  },
  {
    id: 2,
    name: "Дмитрий Волков",
    location: "Москва",
    rating: 5,
    text: "Был в командировке неделю. Идеальная квартира для работы: быстрый Wi-Fi, тихо, удобное рабочее место. До офиса 10 минут. Цена отличная!",
    initials: "ДВ",
    colorClass: "review-avatar-color-2",
  },
  {
    id: 3,
    name: "Елена Петрова",
    location: "Казань",
    rating: 5,
    text: "Путешествовали семьей по Волге. Нижний Новгород покорил! Квартира просторная, чистая, рядом набережная. Дети в восторге от парков. Спасибо!",
    initials: "ЕП",
    colorClass: "review-avatar-color-3",
  },
  {
    id: 4,
    name: "Михаил Соколов",
    location: "Новосибирск",
    rating: 5,
    text: "Регулярно бываю в НН по работе. Эта квартира - лучшее, что я находил! Современный ремонт, всё новое, удобное расположение. Теперь только здесь останавливаюсь.",
    initials: "МС",
    colorClass: "review-avatar-color-4",
  },
  {
    id: 5,
    name: "Ольга Кузнецова",
    location: "Екатеринбург",
    rating: 5,
    text: "Отмечали юбилей в Нижнем. Забронировали апартаменты с видом на слияние рек - это просто волшебство! Романтично, уютно, незабываемо. Город прекрасен!",
    initials: "ОК",
    colorClass: "review-avatar-color-5",
  },
  {
    id: 6,
    name: "Александр Иванов",
    location: "Краснодар",
    rating: 5,
    text: "Был на ярмарке. Квартира рядом с выставочным центром. Бронировал за 2 часа до заезда - всё прошло гладко. Сервис на высоте, рекомендую!",
    initials: "АИ",
    colorClass: "review-avatar-color-6",
  },
];

/**
 * Компонент ReviewsSection
 * Отображает отзывы клиентов
 */
export function ReviewsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        
        {/* Заголовок секции */}
        <div className="reviews-header">
          <h2 className="reviews-title">
            Что говорят <span className="text-gradient">наши гости</span>
          </h2>
          <p className="reviews-subtitle">
            Более 5 000 довольных гостей выбрали нас для комфортного проживания 
            в Нижнем Новгороде
          </p>
        </div>

        {/* Сетка отзывов */}
        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              
              {/* Иконка кавычек */}
              <div className="review-quote-wrapper">
                <QuoteIcon />
              </div>

              {/* Звездный рейтинг */}
              <div className="review-rating">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <StarIcon key={index} />
                ))}
              </div>

              {/* Текст отзыва */}
              <p className="review-text">
                "{review.text}"
              </p>

              {/* Информация об авторе */}
              <div className="review-author">
                {/* Аватар с инициалами */}
                <div className={`review-avatar ${review.colorClass}`}>
                  <span className="review-avatar-text">{review.initials}</span>
                </div>
                
                {/* Имя и город */}
                <div>
                  <div className="review-author-name">{review.name}</div>
                  <div className="review-author-location">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Кнопка "Читать все отзывы" */}
        <div className="reviews-cta">
          <button className="reviews-cta-button">
            Читать все 500+ отзывов
            <svg className="reviews-cta-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Декоративные элементы */}
      <div className="reviews-decoration-1" aria-hidden="true" />
      <div className="reviews-decoration-2" aria-hidden="true" />
    </section>
  );
}
