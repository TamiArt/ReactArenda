/**
 * Файл: SearchBar.jsx
 * Описание: Поисковая строка для каталога
 * Используется в: NewCatalogPage
 */

import "./SearchBar.css";

export function SearchBar() {
  return (
    <div className="search-bar">
      <svg className="search-bar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder="Поиск по названию, району..."
        className="search-bar-input"
      />
    </div>
  );
}
