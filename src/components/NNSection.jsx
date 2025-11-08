/**
 * Файл: NNSection.jsx
 * Описание: Секция о Нижнем Новгороде
 * 
 * Назначение:
 * Презентует Нижний Новгород как идеальное место для туризма и бизнеса.
 * Визуально привлекательная секция с фотографиями и преимуществами города.
 * 
 * Содержит:
 * - Большое фоновое изображение города
 * - Статистику о городе (население, площадь и т.д.)
 * - 4 причины посетить Нижний Новгород
 * - Градиенты и современный дизайн
 * 
 * Используется в: NewHomePage
 * 
 * Особенности города:
 * 1. Исторический центр (Кремль, музеи)
 * 2. Деловой туризм (конференции)
 * 3. Набережные Волги (виды, прогулки)
 * 4. Гастрономия (рестораны, кафе)
 */

import ImageWithFallback from "./figma/ImageWithFallback.jsx";
import "./NNSection.css";

// Иконка достопримечательности
const LandmarkIcon = () => (
  <svg className="nn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

// Иконка бизнес-центра
const BriefcaseIcon = () => (
  <svg className="nn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

// Иконка природы
const TreeIcon = () => (
  <svg className="nn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Иконка ресторана
const RestaurantIcon = () => (
  <svg className="nn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

/**
 * Массив особенностей Нижнего Новгорода
 */
const features = [
  {
    Icon: LandmarkIcon,
    title: "Исторический центр",
    description: "800+ лет истории, Нижегородский Кремль, музеи мирового уровня",
    colorClass: "nn-feature-color-1",
  },
  {
    Icon: BriefcaseIcon,
    title: "Деловой туризм",
    description: "Крупные конференц-центры, удобная инфраструктура для командировок",
    colorClass: "nn-feature-color-2",
  },
  {
    Icon: TreeIcon,
    title: "Набережные Волги",
    description: "Живописные виды, прогулочные зоны, романтические закаты",
    colorClass: "nn-feature-color-3",
  },
  {
    Icon: RestaurantIcon,
    title: "Гастрономия",
    description: "Рестораны национальной кухни, уютные кафе, street food фестивали",
    colorClass: "nn-feature-color-4",
  },
];

/**
 * Компонент NNSection
 * Секция о городе Нижний Новгород
 */
export function NNSection() {
  return (
    <section className="nn-section">
      {/* Фоновое изображение с оверлеем */}
      <div className="nn-background">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1629714456608-63f6a5fd59a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaXpobnklMjBOb3Znb3JvZCUyMGNpdHl8ZW58MXx8fHwxNzYyMDc5MzE5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Нижний Новгород"
          className="nn-bg-image"
        />
        <div className="nn-overlay" />
      </div>

      <div className="container">
        {/* Заголовок */}
        <div className="nn-header">
          <h2 className="nn-title">
            Откройте для себя <span className="text-gradient">Нижний Новгород</span>
          </h2>
          <p className="nn-subtitle">
            Один из красивейших городов России с богатой историей, 
            живописными видами и развитой инфраструктурой
          </p>
        </div>

        {/* Сетка особенностей */}
        <div className="nn-grid">
          {features.map((feature) => (
            <div key={feature.title} className="nn-card">
              {/* Иконка */}
              <div className={`nn-icon-wrapper ${feature.colorClass}`}>
                <feature.Icon />
              </div>
              
              {/* Текст */}
              <h3 className="nn-card-title">{feature.title}</h3>
              <p className="nn-card-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
