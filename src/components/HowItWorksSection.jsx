/**
 * Файл: HowItWorksSection.jsx
 * Описание: Секция "Как это работает"
 * 
 * Назначение:
 * Показывает 3 шага процесса бронирования квартиры.
 * Визуализирует простоту использования сервиса.
 * 
 * Содержит:
 * - Заголовок секции
 * - 3 карточки с номерами шагов
 * - Иконки для каждого шага
 * - Линии-коннекторы между шагами (на десктопе)
 * - Анимации при hover
 * 
 * Используется в: NewHomePage
 * 
 * Шаги:
 * 1. Выберите (поиск квартиры)
 * 2. Забронируйте (оплата)
 * 3. Заселитесь (получение ключей)
 */

import "./HowItWorksSection.css";

// Иконка карты с поиском (Выберите)
const SearchMapIcon = () => (
  <svg className="hiw-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>
);

// Иконка кредитной карты (Забронируйте)
const CreditCardIcon = () => (
  <svg className="hiw-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

// Иконка ключа (Заселитесь)
const KeyIcon = () => (
  <svg className="hiw-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

/**
 * Массив шагов работы с сервисом
 * Каждый объект содержит: номер, иконку, заголовок и описание
 */
const steps = [
  {
    number: "01",
    Icon: SearchMapIcon,
    title: "Выберите",
    description: "Найдите идеальную квартиру через удобную карту и фильтры",
  },
  {
    number: "02",
    Icon: CreditCardIcon,
    title: "Забронируйте",
    description: "Оплатите онлайн безопасно и получите мгновенное подтверждение",
  },
  {
    number: "03",
    Icon: KeyIcon,
    title: "Заселитесь",
    description: "Получите код от двери или встретьтесь с хозяином в удобное время",
  },
];

/**
 * Компонент HowItWorksSection
 * Отображает процесс работы с сервисом
 */
export function HowItWorksSection() {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="container">
        
        {/* Заголовок секции */}
        <div className="hiw-header">
          <h2 className="hiw-title">
            Как <span className="text-gradient">это работает</span>
          </h2>
          <p className="hiw-subtitle">
            Всего три простых шага отделяют вас от уютной квартиры в Нижнем Новгороде
          </p>
        </div>

        {/* Сетка шагов */}
        <div className="hiw-grid">
          
          {/* Линия-коннектор между шагами (только на десктопе) */}
          <div className="hiw-connector-line" aria-hidden="true" />
          
          {/* Перебираем массив шагов */}
          {steps.map((step, index) => (
            <div key={step.number} className="hiw-step-container">
              
              {/* Карточка шага */}
              <div className="hiw-step-card">
                
                {/* Номер шага - большая цифра */}
                <div className="hiw-step-number">{step.number}</div>
                
                {/* Контейнер иконки */}
                <div className="hiw-icon-wrapper">
                  <div className="hiw-icon-inner">
                    <step.Icon />
                  </div>
                </div>
                
                {/* Заголовок шага */}
                <h3 className="hiw-step-title">{step.title}</h3>
                
                {/* Описание шага */}
                <p className="hiw-step-description">
                  {step.description}
                </p>
              </div>

              {/* Декоративный круг на линии (только на десктопе, кроме последнего) */}
              {index < steps.length - 1 && (
                <div className="hiw-connector-dot" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Декоративный элемент - размытый круг */}
      <div className="hiw-decoration" aria-hidden="true" />
    </section>
  );
}
