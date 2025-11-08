/**
 * Файл: App.jsx
 * Описание: Главный компонент приложения iZi APART
 * 
 * Назначение:
 * Корневой компонент React приложения для сайта посуточной аренды квартир
 * в Нижнем Новгороде. Управляет роутингом между страницами и темой оформления.
 * 
 * Основной функционал:
 * - Переключение между страницами (главная/каталог) без перезагрузки
 * - Управление темой оформления (светлая/темная)
 * - Сохранение состояния в localStorage
 * - Синхронизация с URL через hash-навигацию
 * 
 * Используется в: index.html как корневой компонент
 * 
 * Зависимости:
 * - React (useState, useEffect)
 * - Компонент Header для шапки сайта
 * - Компонент Footer для подвала
 * - NewHomePage для главной страницы
 * - NewCatalogPage для каталога квартир
 * - Toaster для уведомлений
 */

import { useState, useEffect } from "react";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { NewHomePage } from "./pages/NewHomePage.jsx";
import { NewCatalogPage } from "./pages/NewCatalogPage.jsx";
import { Toaster } from "./components/ui/sonner.jsx";
import "./App.css";

/**
 * Главный компонент приложения App
 * 
 * Управляет:
 * - Роутингом между страницами
 * - Темой оформления (светлая/темная)
 * - Сохранением настроек пользователя
 * 
 * @returns {JSX.Element} Корневой элемент приложения
 */
export default function App() {
  // Состояние текущей страницы: 'home' (главная) или 'catalog' (каталог)
  const [currentPage, setCurrentPage] = useState('home');
  
  // Состояние темы оформления: 'light' (светлая) или 'dark' (темная)
  // При первой загрузке проверяем сохраненную тему в localStorage
  const [theme, setTheme] = useState(() => {
    // Пытаемся получить сохраненную тему из localStorage
    const savedTheme = localStorage.getItem('theme');
    // Если тема сохранена, используем её, иначе 'light' по умолчанию
    return savedTheme || 'light';
  });

  /**
   * Обработчик навигации между страницами
   * 
   * @param {string} page - Название страницы: 'home' или 'catalog'
   */
  const handleNavigate = (page) => {
    setCurrentPage(page);
    // Плавная прокрутка страницы вверх при переходе
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Переключатель темы оформления
   * Меняет тему с светлой на темную и наоборот
   */
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  /**
   * Эффект: Инициализация при монтировании компонента
   * Проверяет hash в URL и устанавливает соответствующую страницу
   */
  useEffect(() => {
    const hash = window.location.hash.slice(1); // Убираем символ # из hash
    if (hash === 'catalog') {
      setCurrentPage('catalog');
    }
  }, []); // Пустой массив зависимостей = выполнится один раз при монтировании

  /**
   * Эффект: Синхронизация URL с текущей страницей
   * Обновляет hash в адресной строке при изменении страницы
   */
  useEffect(() => {
    // Если главная страница - пустой hash, иначе - название страницы
    window.location.hash = currentPage === 'home' ? '' : currentPage;
  }, [currentPage]); // Выполняется при изменении currentPage

  /**
   * Эффект: Применение темы к документу
   * Добавляет/убирает класс 'dark' у корневого элемента HTML
   * Сохраняет выбор темы в localStorage для персистентности
   */
  useEffect(() => {
    // Применяем класс 'dark' к <html> элементу для темной темы
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Сохраняем выбранную тему в localStorage
    localStorage.setItem('theme', theme);
  }, [theme]); // Выполняется при изменении theme

  return (
    // Основной контейнер приложения
    // Растягивается на всю высоту экрана минимум
    <div className="app-container">
      
      {/* Шапка сайта (Header)
          - Липкая (остается вверху при прокрутке)
          - Содержит логотип, навигацию, переключатель темы
      */}
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      
      {/* Основной контент страницы (Main)
          - Занимает все доступное пространство между Header и Footer
      */}
      <main className="app-main">
        {/* Условный рендеринг: показываем нужную страницу */}
        {currentPage === 'home' && <NewHomePage onNavigate={handleNavigate} theme={theme} />}
        {currentPage === 'catalog' && <NewCatalogPage onNavigate={handleNavigate} />}
      </main>
      
      {/* Подвал сайта (Footer)
          - Контактная информация
          - Ссылки на соцсети
          - Копирайт
      */}
      <Footer />
      
      {/* Компонент для показа уведомлений (toast notifications)
          - Используется для информирования пользователя о действиях
          - Например: "Квартира забронирована", "Ошибка при отправке"
      */}
      <Toaster />
    </div>
  );
}
