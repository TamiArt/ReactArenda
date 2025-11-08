/**
 * Файл: FeaturesSection.jsx
 * Описание: Секция преимуществ сервиса
 * 
 * Назначение:
 * Отображает 4 основных преимущества сервиса в виде карточек с иконками.
 * Каждая карточка имеет цветную иконку, заголовок и описание.
 * 
 * Содержит:
 * - Заголовок секции с подзаголовком
 * - 4 карточки преимуществ (сетка)
 * - Анимации при hover (поворот иконки, увеличение карточки)
 * - Декоративные blur-элементы на фоне
 * 
 * Используется в: NewHomePage
 * 
 * Преимущества:
 * 1. Без посредников
 * 2. Мгновенное подтверждение
 * 3. Проверенная чистота
 * 4. Поддержка 24/7
 */

import "./FeaturesSection.css";

// Иконка щита (Безопасность)
const ShieldIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

// Иконка часов (Быстрое бронирование)
const ClockIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Иконка звезды (Лучшие предложения)
const StarIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

// Иконка наушников (Поддержка 24/7)
const HeadphonesIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
);

/**
 * Массив преимуществ
 * Каждый объект содержит иконку, заголовок и описание
 */
const features = [
  {
    Icon: ShieldIcon,
    title: "Без посредников",
    description: "Напрямую от хозяев. Безопасные платежи и защита данных.",
    colorClass: "features-icon-color-1"
  },
  {
    Icon: ClockIcon,
    title: "Мгновенное подтверждение",
    description: "Забронируйте квартиру за минуту онлайн без звонков.",
    colorClass: "features-icon-color-2"
  },
  {
    Icon: StarIcon,
    title: "Проверенная чистота",
    description: "Все квартиры проверены по стандартам гостиниц.",
    colorClass: "features-icon-color-3"
  },
  {
    Icon: HeadphonesIcon,
    title: "Поддержка 24/7",
    description: "Наша команда всегда готова помочь в любое время суток.",
    colorClass: "features-icon-color-4"
  },
];

/**
 * Компонент FeaturesSection
 * Отображает преимущества сервиса
 */
export function FeaturesSection() {
  return (
    <section className="features-section" id="about">
      {/* Декоративные blur-элементы */}
      <div className="features-decoration-1" />
      <div className="features-decoration-2" />
      
      <div className="container">
        {/* Заголовок секции */}
        <div className="features-header">
          <h2 className="features-title">
            Почему <span className="text-gradient">выбирают нас</span>
          </h2>
          <p className="features-subtitle">
            Мы делаем аренду квартир простой, безопасной и удобной 
            для туристов и деловых путешественников
          </p>
        </div>

        {/* Сетка карточек преимуществ */}
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="features-card">
              {/* Контейнер иконки с градиентом */}
              <div className={`features-icon-wrapper ${feature.colorClass}`}>
                <feature.Icon className="features-icon" />
              </div>
              
              {/* Заголовок преимущества */}
              <h3 className="features-card-title">{feature.title}</h3>
              
              {/* Описание преимущества */}
              <p className="features-card-description">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
