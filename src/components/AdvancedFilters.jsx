/**
 * Файл: AdvancedFilters.jsx
 * Описание: Расширенные фильтры для каталога
 * Используется в: NewCatalogPage (в Sheet)
 * 
 * Назначение:
 * - Позволяет фильтровать квартиры по цене, комнатам, количеству гостей.
 * - Работает внутри выдвижной панели (Sheet).
 * - Поддерживает сброс и применение фильтров.
 */

import { useState } from "react";
import "./AdvancedFilters.css";

export function AdvancedFilters({ onApply, onClose }) {
  // Состояние: диапазон цены [min, max]
  const [priceRange, setPriceRange] = useState([1000, 10000]);

  // Состояние: выбранные комнаты (массив чисел)
  const [rooms, setRooms] = useState([]);

  // Состояние: минимальное количество гостей
  const [guests, setGuests] = useState(1);

  /**
   * Обработчик применения фильтров
   * Передаёт текущие значения родителю (NewCatalogPage)
   */
  const handleApply = () => {
    onApply({ priceRange, rooms, guests });
  };

  /**
   * Обработчик сброса всех фильтров к значениям по умолчанию
   */
  const handleReset = () => {
    setPriceRange([1000, 10000]);
    setRooms([]);
    setGuests(1);
  };

  /**
   * Переключатель выбора комнаты
   * Если комната уже выбрана — убирает её из массива, иначе — добавляет.
   */
  const toggleRoom = (room) => {
    setRooms(prev => 
      prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]
    );
  };

  /**
   * Обработчик изменения минимальной цены
   * Позволяет стирать значение (пустая строка → 0)
   */
  const handleMinPriceChange = (e) => {
    const value = e.target.value === "" ? 0 : Number(e.target.value);
    setPriceRange([value, priceRange[1]]);
  };

  /**
   * Обработчик изменения максимальной цены
   */
  const handleMaxPriceChange = (e) => {
    const value = e.target.value === "" ? 0 : Number(e.target.value);
    setPriceRange([priceRange[0], value]);
  };

  return (
    <div className="advanced-filters">
      {/* Секция: Цена за сутки */}
      <div className="filter-section">
        <label className="filter-label" htmlFor="min-price">Цена за сутки (₽)</label>
        <div className="filter-price-inputs">
          {/* Поле для минимальной цены */}
          <input
            id="min-price"
            type="number"
            min="0"
            max="100000"
            step="100"
            value={priceRange[0] || ""}
            onChange={handleMinPriceChange}
            className="filter-price-input" // 👈 ИСПРАВЛЕНО: теперь правильный класс!
            placeholder="От"
          />
          <span aria-hidden="true">—</span>
          {/* Поле для максимальной цены */}
          <input
            id="max-price"
            type="number"
            min="0"
            max="100000"
            step="100"
            value={priceRange[1] || ""}
            onChange={handleMaxPriceChange}
            className="filter-price-input" // 👈 ИСПРАВЛЕНО: теперь правильный класс!
            placeholder="До"
          />
        </div>
      </div>

      {/* Секция: Количество комнат */}
      <div className="filter-section">
        <label className="filter-label">Количество комнат</label>
        <div className="filter-chips">
          {[1, 2, 3, 4].map(room => (
            <button
              key={room}
              type="button" // важно: не "submit"
              onClick={() => toggleRoom(room)}
              className={`filter-chip ${rooms.includes(room) ? 'filter-chip-active' : ''}`}
              aria-pressed={rooms.includes(room)}
            >
              {room} {room === 1 ? 'комн.' : 'комн.'}
            </button>
          ))}
        </div>
      </div>

      {/* Секция: Минимум гостей */}
      <div className="filter-section">
        <label className="filter-label">Минимум гостей: {guests}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="filter-range"
          aria-label="Выберите минимальное количество гостей"
        />
      </div>

      {/* Кнопки действий */}
      <div className="filter-actions">
        <button 
          type="button" 
          onClick={handleReset} 
          className="filter-btn filter-btn-secondary"
        >
          Сбросить
        </button>
        <button 
          type="button" 
          onClick={handleApply} 
          className="filter-btn filter-btn-primary"
        >
          Применить
        </button>
      </div>
    </div>
  );
}