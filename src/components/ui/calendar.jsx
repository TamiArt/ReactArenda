/**
 * Файл: calendar.jsx
 * Компонент: Calendar - Календарь для выбора дат
 * 
 * Назначение:
 * Интерактивный календарь для выбора даты или диапазона дат.
 * Используется для выбора дат заезда/выезда при бронировании квартир.
 * 
 * Где используется:
 * - ApartmentModal: выбор дат бронирования
 * - FilterSection: фильтр по датам
 * 
 * Примечание:
 * Требует библиотеку 'react-day-picker': npm install react-day-picker
 * 
 * Пример использования:
 * import { Calendar } from "./components/ui/calendar.jsx";
 * 
 * const [date, setDate] = useState(new Date());
 * 
 * <Calendar
 *   mode="single"
 *   selected={date}
 *   onSelect={setDate}
 * />
 */

"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./calendar.css";

// Базовая реализация календаря без react-day-picker
function Calendar({
  className = "",
  selected,
  onSelect,
  mode = "single",
  ...props
}) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDayClick = (day) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    onSelect && onSelect(newDate);
  };

  const isSelected = (day) => {
    if (!selected) return false;
    const dayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return selected.toDateString() === dayDate.toDateString();
  };

  const monthNames = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
  ];

  const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

  return (
    <div className={`calendar ${className}`.trim()} {...props}>
      <div className="calendar-header">
        <button
          type="button"
          className="calendar-nav-button"
          onClick={handlePrevMonth}
        >
          <ChevronLeft className="calendar-nav-icon" />
        </button>
        <div className="calendar-month-label">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </div>
        <button
          type="button"
          className="calendar-nav-button"
          onClick={handleNextMonth}
        >
          <ChevronRight className="calendar-nav-icon" />
        </button>
      </div>

      <div className="calendar-days-header">
        {dayNames.map((day) => (
          <div key={day} className="calendar-day-name">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-days-grid">
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="calendar-day calendar-day-empty" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          return (
            <button
              key={day}
              type="button"
              className={`calendar-day ${isSelected(day) ? "calendar-day-selected" : ""}`}
              onClick={() => handleDayClick(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { Calendar };
