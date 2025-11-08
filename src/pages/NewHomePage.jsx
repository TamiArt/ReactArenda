/**
 * Файл: NewHomePage.jsx
 * Описание: Главная страница сайта iZi APART
 * 
 * Назначение:
 * Основная посадочная страница сайта посуточной аренды квартир.
 * 
 * Содержит секции:
 * 1. Hero-секция с поиском квартир (фон + логотип + форма)
 * 2. Преимущества сервиса (4 карточки)
 * 3. О нас (статистика + изображение)
 * 4. Как забронировать (4 шага)
 * 5. Контакты (форма обратной связи)
 * 6. Призыв к действию (CTA)
 * 
 * Используется в: App.jsx при currentPage === 'home'
 * 
 * Зависимости:
 * - ImageWithFallback для отображения изображений
 * - Логотипы из Figma (светлый и темный варианты)
 * - NewHomePage.css для стилей
 */

// ⚠️ ИМПОРТЫ — обновлено: ImageWithFallback удалён, так как больше не используется в Hero-секции
// Если он используется в других секциях (например, "О нас"), оставь импорт.
import ImageWithFallback from "../components/figma/ImageWithFallback";
import logoLightImage from "figma:asset/bed9492bd04f3e873af6530d20cba91f5422f80b.png";
import logoDarkImage from "figma:asset/4e59d674c3b29c8a3cfeae4a541851721abe79bd.png";
import aboutUsImage from '../assets/about-us.jpg';
import "./NewHomePage.css";


/**
 * Компонент главной страницыф
 * 
 * @param {Object} props - Пропсы компонента
 * @param {Function} props.onNavigate - Функция для навигации между страницами
 * @param {string} props.theme - Текущая тема ('light' или 'dark')
 * @returns {JSX.Element} Главная страница
 */
export function NewHomePage({ onNavigate, theme }) {
  return (
    <>
      {/* ========================================
          СЕКЦИЯ 1: HERO — ГРАДИЕНТНЫЙ ФОН, УВЕЛИЧЕННЫЙ ЛОГОТИП, ЗАГОЛОВОК НАД ФОРМОЙ
          ======================================== */}
      {/* 
        ОБНОВЛЕНО: Улучшена компоновка для сохранения прежних размеров.
        Причина:
        - Логотип увеличен до 150px, но остаётся в верхней части секции (как и раньше).
        - Заголовок "Квартиры посуточно..." расположен сразу под логотипом, поверх фона.
        - Форма поиска остаётся на своём месте — не смещается вниз.
        - Добавлены отступы, чтобы контент не перекрывал друг друга.
        - Градиентный фон сохранён, изображение удалено.
      */}
<section className="hero-section">
  {/* Контент поверх фона */}
  <div className="hero-content">
    {/* Логотип */}
    <img
      src={theme === 'light' ? logoLightImage : logoDarkImage}
      alt="Логотип iZi APART"
      className="hero-logo-img"
    />

    {/* Заголовок */}
    <h1 className="hero-title">
      Квартиры посуточно в<br />
      <span className="hero-title-accent">Нижнем Новгороде</span>
    </h1>

    {/* Подзаголовок */}
    <p className="hero-subtitle">
      Более 500 проверенных квартир для вашего комфортного отдыха
    </p>

    {/* Поисковая форма — под заголовком, можно поднять выше через CSS */}
    <div className="search-form-container">
      <form className="search-form">
        {/* Поле: Дата заезда */}
        <div className="form-field">
          <label className="form-label">Заезд</label>
          <input
            type="date"
            defaultValue={new Date().toISOString().split('T')[0]}
            className="form-input"
            style={{ colorScheme: 'light' }}
          />
        </div>
        
        {/* Поле: Дата выезда */}
        <div className="form-field">
          <label className="form-label">Выезд</label>
          <input
            type="date"
            defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
            className="form-input"
            style={{ colorScheme: 'light' }}
          />
        </div>
        
        {/* Поле: Количество гостей */}
        <div className="form-field">
          <label className="form-label">Гостей</label>
          <select 
            defaultValue="2 гостя"
            className="form-select"
          >
            <option>1 гость</option>
            <option>2 гостя</option>
            <option>3 гостя</option>
            <option>4 гостя</option>
            <option>5+ гостей</option>
          </select>
        </div>
        
        {/* Кнопка поиска */}
        <div className="form-button-container">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="search-button"
          >
            Найти квартиру
          </button>
        </div>
      </form>
    </div>
  </div>
</section>
      {/* ========================================
          СЕКЦИЯ 2: ПРЕИМУЩЕСТВА
          ======================================== */}
      <section className="advantages-section">
        <div className="container">
          {/* Заголовок секции */}
          <div className="section-header">
            <h2 className="section-title">
              Почему выбирают <span className="text-gradient">нас</span>
            </h2>
            <p className="section-description">
              Мы предлагаем лучшие условия для вашего комфортного проживания
            </p>
          </div>

          {/* Сетка с преимуществами */}
          <div className="advantages-grid">
            {/* Преимущество 1: Проверенные квартиры */}
            <div className="advantage-card">
              <div className="advantage-icon-wrapper">
                <svg className="advantage-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="advantage-title">Проверенные квартиры</h3>
              <p className="advantage-text">Все объекты проходят тщательную проверку перед размещением</p>
            </div>

            {/* Преимущество 2: 24/7 Поддержка */}
            <div className="advantage-card">
              <div className="advantage-icon-wrapper">
                <svg className="advantage-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="advantage-title">24/7 Поддержка</h3>
              <p className="advantage-text">Круглосуточная помощь по любым вопросам</p>
            </div>

            {/* Преимущество 3: Лучшие цены */}
            <div className="advantage-card">
              <div className="advantage-icon-wrapper">
                <svg className="advantage-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="advantage-title">Лучшие цены</h3>
              <p className="advantage-text">Никаких скрытых комиссий и доплат</p>
            </div>

            {/* Преимущество 4: Онлайн оплата */}
            <div className="advantage-card">
              <div className="advantage-icon-wrapper">
                <svg className="advantage-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="advantage-title">Онлайн оплата</h3>
              <p className="advantage-text">Безопасные платежи любым удобным способом</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          СЕКЦИЯ 3: О НАС
          ======================================== */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            {/* Текстовый блок */}
            <div className="about-text">
              <h2 className="about-title">
                О нашем <span className="text-gradient">сервисе</span>
              </h2>
              <p className="about-paragraph">
                Мы — ведущий сервис посуточной аренды квартир в Нижнем Новгороде. 
                Работаем с 2015 года и помогли более 15 000 гостей найти идеальное жилье для отдыха или деловых поездок.
              </p>
              <p className="about-paragraph">
                Наша миссия — сделать аренду квартир простой, безопасной и доступной для каждого. 
                Мы тщательно проверяем каждую квартиру и собственника, чтобы вы могли быть уверены в качестве жилья.
              </p>
              
              {/* Статистика */}
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-value">500+</div>
                  <div className="stat-label">Квартир в аренду</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">15K+</div>
                  <div className="stat-label">Довольных гостей</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">4.9</div>
                  <div className="stat-label">Средний рейтинг</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">24/7</div>
                  <div className="stat-label">Поддержка</div>
                </div>
              </div>
            </div>
            
            {/* Изображение */}
            <div className="about-image-container">
              <div className="about-image-wrapper">
                <ImageWithFallback
                  src={aboutUsImage} 
                  alt="О нас"
                  className="about-image"
                />
              </div>
              {/* Декоративные элементы */}
              <div className="about-decoration-1"></div>
              <div className="about-decoration-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          СЕКЦИЯ 4: КАК ЗАБРОНИРОВАТЬ
          ======================================== */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="container">
          {/* Заголовок */}
          <div className="section-header">
            <h2 className="section-title">
              Как <span className="text-gradient">забронировать</span>
            </h2>
            <p className="section-description">
              Всего 4 простых шага до вашего идеального жилья
            </p>
          </div>

          {/* Шаги */}
          <div className="steps-grid">
            {/* Шаг 1 */}
            <div className="step-item">
              <div className="step-number-outer">
                <div className="step-number-inner">1</div>
              </div>
              <h3 className="step-title">Найдите квартиру</h3>
              <p className="step-description">Выберите подходящий вариант из каталога</p>
              <svg className="step-arrow" fill="none" stroke="currentColor" viewBox="0 0 64 32">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M0 16h60m0 0l-8-8m8 8l-8 8" />
              </svg>
            </div>

            {/* Шаг 2 */}
            <div className="step-item">
              <div className="step-number-outer">
                <div className="step-number-inner">2</div>
              </div>
              <h3 className="step-title">Свяжитесь с нами</h3>
              <p className="step-description">Отправьте заявку или позвоните</p>
              <svg className="step-arrow" fill="none" stroke="currentColor" viewBox="0 0 64 32">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M0 16h60m0 0l-8-8m8 8l-8 8" />
              </svg>
            </div>

            {/* Шаг 3 */}
            <div className="step-item">
              <div className="step-number-outer">
                <div className="step-number-inner">3</div>
              </div>
              <h3 className="step-title">Внесите оплату</h3>
              <p className="step-description">Оплатите удобным способом</p>
              <svg className="step-arrow" fill="none" stroke="currentColor" viewBox="0 0 64 32">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M0 16h60m0 0l-8-8m8 8l-8 8" />
              </svg>
            </div>

            {/* Шаг 4 */}
            <div className="step-item">
              <div className="step-number-outer">
                <div className="step-number-inner">4</div>
              </div>
              <h3 className="step-title">Заезжайте</h3>
              <p className="step-description">Получите ключи и наслаждайтесь</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          СЕКЦИЯ 5: КОНТАКТЫ И ФОРМА
          ======================================== */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Контактная информация */}
            <div className="contact-info">
              <h2 className="contact-title">Остались вопросы?</h2>
              <p className="contact-subtitle">
                Свяжитесь с нами любым удобным способом, и мы поможем подобрать идеальную квартиру
              </p>
              
              {/* Список контактов */}
              <div className="contact-list">
                {/* Телефон */}
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-label">Телефон</div>
                    <div className="contact-value">+7 (831) 123-45-67</div>
                  </div>
                </div>
                
                {/* Email */}
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value">info@nn-apartments.ru</div>
                  </div>
                </div>
                
                {/* Адрес */}
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-label">Адрес</div>
                    <div className="contact-value">Нижний Новгород, ул. Большая Покровская, 1</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Форма обратной связи */}
            <div className="contact-form-wrapper">
              <h3 className="contact-form-title">Отправить заявку</h3>
              <form className="contact-form">
                {/* Поле: Имя */}
                <div className="contact-form-field">
                  <label className="contact-form-label">Ваше имя</label>
                  <input
                    type="text"
                    placeholder="Иван Иванов"
                    className="contact-form-input"
                  />
                </div>
                
                {/* Поле: Телефон */}
                <div className="contact-form-field">
                  <label className="contact-form-label">Телефон</label>
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    className="contact-form-input"
                  />
                </div>
                
                {/* Поле: Сообщение */}
                <div className="contact-form-field">
                  <label className="contact-form-label">Сообщение</label>
                  <textarea
                    rows={4}
                    placeholder="Расскажите о ваших пожеланиях..."
                    className="contact-form-textarea"
                  ></textarea>
                </div>
                
                {/* Кнопка отправки */}
                <button
                  type="submit"
                  className="contact-form-submit"
                >
                  Отправить заявку
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          СЕКЦИЯ 6: ПРИЗЫВ К ДЕЙСТВИЮ (CTA)
          ======================================== */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">
            Готовы найти свою <span className="text-gradient">идеальную квартиру</span>?
          </h2>
          <p className="cta-description">
            Более 500 вариантов жилья в лучших районах Нижнего Новгорода
          </p>
          <button
            onClick={() => onNavigate('catalog')}
            className="cta-button"
          >
            Перейти в каталог
          </button>
        </div>
      </section>
    </>
  );
}
