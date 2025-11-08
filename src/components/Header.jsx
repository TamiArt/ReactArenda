/**
 * Файл: Header.jsx  
 * Описание: Липкая шапка сайта с навигацией
 * 
 * Содержит:
 * - Логотип и название сайта
 * - Навигационное меню (десктоп + мобильное)
 * - Кнопки действий (Войти, Разместить объявление)
 * - Переключатель темы (светлая/темная)
 * 
 * Используется в: App.jsx
 */

import { Button } from "./ui/button.jsx";
import { useState } from "react";
import "./Header.css";

// Иконка домика для логотипа
const HomeIcon = () => (
  <svg className="header-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

// Иконка меню (гамбургер)
const MenuIcon = () => (
  <svg className="header-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

// Иконка закрытия меню (крестик)
const XIcon = () => (
  <svg className="header-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Иконка солнца (светлая тема)
const SunIcon = () => (
  <svg className="header-theme-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

// Иконка луны (темная тема)
const MoonIcon = () => (
  <svg className="header-theme-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export function Header({ currentPage, onNavigate, theme, onToggleTheme }) {
  // Состояние мобильного меню (открыто/закрыто)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Основная строка */}
        <div className="header-main">
          
          {/* Логотип */}
          <button onClick={() => onNavigate('home')} className="header-logo-btn">
            <div className="header-logo-icon">
              <HomeIcon />
            </div>
            <div className="header-logo-text">
              <div className="header-logo-title">iZi APART</div>
              <div className="header-logo-subtitle">Нижний Новгород</div>
            </div>
          </button>

          {/* Навигация (десктоп) */}
          <nav className="header-nav">
            <button onClick={() => onNavigate('home')}
              className={`header-nav-link ${currentPage === 'home' ? 'header-nav-link-active' : ''}`}>
              Главная
            </button>
            <button onClick={() => onNavigate('catalog')}
              className={`header-nav-link ${currentPage === 'catalog' ? 'header-nav-link-active' : ''}`}>
              Каталог квартир
            </button>
            <button onClick={() => {
                onNavigate('home');
                setTimeout(() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }), 100);
              }} className="header-nav-link">
              Как это работает
            </button>
            <button onClick={() => {
                onNavigate('home');
                setTimeout(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }), 100);
              }} className="header-nav-link">
              Отзывы
            </button>
          </nav>

          {/* Кнопки действий (десктоп) */}
          <div className="header-actions">
            <Button variant="ghost" className="header-btn-login">Войти</Button>
            <Button className="header-btn-post">Разместить объявление</Button>
            {/* Переключатель темы — только на десктопе (>768px) */}
            <button onClick={onToggleTheme} className="header-theme-toggle"
              aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}>
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>

          {/* Кнопка мобильного меню */}
          <button className="header-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>

          {/* 
            ✅ Кнопка темы для мобильных и маленьких экранов (≤768px)
            Расположена в шапке, под бургером, без текста — только иконка
          */}
          <button 
            onClick={onToggleTheme} 
            className="header-mobile-theme-toggle"
            aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>

        {/* Мобильное меню (показывается на ≤768px при открытии) */}
        {mobileMenuOpen && (
          <div className="header-mobile-menu">
            <button onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
              className={`header-mobile-link ${currentPage === 'home' ? 'header-mobile-link-active' : ''}`}>
              Главная
            </button>
            <button onClick={() => { onNavigate('catalog'); setMobileMenuOpen(false); }}
              className={`header-mobile-link ${currentPage === 'catalog' ? 'header-mobile-link-active' : ''}`}>
              Каталог квартир
            </button>
            <button onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
                setTimeout(() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }), 100);
              }} className="header-mobile-link">
              Как это работает
            </button>
            <button onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
                setTimeout(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }), 100);
              }} className="header-mobile-link">
              Отзывы
            </button>
            
            <div className="header-mobile-actions">
              <Button variant="ghost" className="w-full">Войти</Button>
              <Button className="w-full bg-primary hover:bg-primary/90">Разместить объявление</Button>
              {/* 
                ❌ Надписи "Темная тема" / "Светлая тема" полностью удалены из проекта.
                Кнопка темы на мобильных теперь находится в шапке, а не здесь.
              */}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}