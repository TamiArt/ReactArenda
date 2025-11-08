/**
 * Компонент Footer - Подвал сайта
 * 
 * Описание:
 * Футер с информацией о компании, навигацией, контактами и социальными сетями.
 * Разделен на 4 колонки на десктопе, адаптивен на мобильных.
 * 
 * Расположение: Низ всех страниц сайта
 * 
 * Особенности:
 * - Логотип и краткое описание компании
 * - Ссылки на разделы сайта
 * - Контактная информация (телефон, email, адрес)
 * - Социальные сети (заглушки)
 * - Копирайт с текущим годом
 * - Декоративные blur-элементы на фоне
 * 
 * Структура:
 * 1. Бренд и описание
 * 2. Быстрые ссылки (Главная, Каталог и т.д.)
 * 3. Контакты (телефон, email, адрес)
 * 4. Социальные сети
 * 5. Копирайт (внизу)
 */

/**
 * Иконка домика для логотипа
 * Встроенный SVG - идентичен иконке в Header
 */
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
    />
  </svg>
);

/**
 * Иконка электронной почты
 */
const MailIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
    />
  </svg>
);

/**
 * Иконка телефона
 */
const PhoneIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
    />
  </svg>
);

/**
 * Иконка маркера на карте (геолокация)
 */
const MapPinIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
    />
  </svg>
);

/**
 * Основной компонент Footer
 * 
 * @returns {JSX.Element} Подвал сайта
 */
export function Footer() {
  // Получаем текущий год для копирайта
  const currentYear = new Date().getFullYear();

  return (
    // id="contact" для якорной ссылки из навигации
    // relative для позиционирования декоративных элементов
    // overflow-hidden чтобы blur-элементы не выходили за границы
    <footer className="bg-gradient-to-b from-background to-muted/60 border-t border-primary/20 pt-20 pb-10 relative overflow-hidden" id="contact">
      
      {/* ДЕКОРАТИВНЫЕ ЭЛЕМЕНТЫ (размытые круги для атмосферы) */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-secondary/5 to-transparent rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4">
        
        {/* ОСНОВНАЯ СЕТКА ФУТЕРА - 4 колонки на десктопе, 1-2 на мобильных */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          
          {/* КОЛОНКА 1: Бренд и описание компании */}
          <div>
            {/* Логотип - идентичен Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-warm">
                <HomeIcon />
              </div>
              <div>
                <div className="text-xl tracking-tight">iZi APART</div>
                <div className="text-xs text-muted-foreground">Нижний Новгород</div>
              </div>
            </div>
            {/* Краткое описание компании */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              Посуточная аренда квартир в Нижнем Новгороде. 
              Более 500 проверенных квартир для туристов и командировок.
            </p>
          </div>

          {/* КОЛОНКА 2: Быстрые ссылки на разделы сайта */}
          <div>
            <h3 className="mb-5">Быстрые ссылки</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {/* Ссылка на главную */}
              <li>
                <a href="#" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                  Главная
                </a>
              </li>
              {/* Ссылка на каталог */}
              <li>
                <a href="#catalog" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                  Каталог квартир
                </a>
              </li>
              {/* Якорная ссылка на секцию "Как это работает" */}
              <li>
                <a href="#how-it-works" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                  Как это работает
                </a>
              </li>
              {/* Якорная ссылка на отзывы */}
              <li>
                <a href="#reviews" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                  Отзывы
                </a>
              </li>
              {/* Ссылка на форму обратной связи */}
              <li>
                <a href="#contact" className="hover:text-primary transition-colors inline-flex items-center gap-2">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* КОЛОНКА 3: Контактная информация */}
          <div>
            <h3 className="mb-5">Контакты</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              {/* Телефон */}
              <li className="flex items-start gap-3">
                <PhoneIcon />
                <div>
                  <div>+7 (831) 123-45-67</div>
                  <div className="text-xs opacity-70">Ежедневно 9:00 - 21:00</div>
                </div>
              </li>
              {/* Email */}
              <li className="flex items-start gap-3">
                <MailIcon />
                <div>
                  <a href="mailto:info@nn-apartments.ru" className="hover:text-primary transition-colors">
                    info@nn-apartments.ru
                  </a>
                </div>
              </li>
              {/* Адрес офиса */}
              <li className="flex items-start gap-3">
                <MapPinIcon />
                <div>
                  Нижний Новгород<br />
                  ул. Большая Покровская, 1
                </div>
              </li>
            </ul>
          </div>

          {/* КОЛОНКА 4: Социальные сети и дополнительная информация */}
          <div>
            <h3 className="mb-5">Мы в соцсетях</h3>
            <div className="flex gap-3 mb-6">
              {/* Заглушки для иконок соцсетей */}
              {/* В продакшене здесь будут реальные ссылки на VK, Telegram, WhatsApp */}
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="VK"
              >
                <span className="text-xs">VK</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <span className="text-xs">TG</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <span className="text-xs">WA</span>
              </a>
            </div>
            {/* Дополнительные ссылки (правовая информация) */}
            <div className="text-sm text-muted-foreground space-y-2">
              <div>
                <a href="#" className="hover:text-primary transition-colors">
                  Политика конфиденциальности
                </a>
              </div>
              <div>
                <a href="#" className="hover:text-primary transition-colors">
                  Пользовательское соглашение
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* КОПИРАЙТ (разделительная линия и текст внизу) */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            {/* Текст копирайта с текущим годом */}
            <div>
              © {currentYear} iZi APART. Все права защищены.
            </div>
            {/* Дополнительная информация */}
            <div className="flex gap-6">
              <span>ИНН: 1234567890</span>
              <span>ОГРН: 1234567890123</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
