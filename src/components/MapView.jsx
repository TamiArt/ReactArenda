/**
 * Файл: MapView.jsx
 * Описание: Интерактивная карта с Яндекс.Картами
 * Используется в: NewCatalogPage
 */

import { useEffect, useRef } from "react";
import "./MapView.css";

export function MapView({ apartments, onApartmentClick }) {
  const mapRef = useRef(null);

  useEffect(() => {
    // Проверяем загружен ли API Яндекс.Карт
    if (typeof window.ymaps === 'undefined') {
      console.log('Яндекс.Карты не загружены');
      return;
    }

    // Инициализируем карту
    window.ymaps.ready(() => {
      const map = new window.ymaps.Map(mapRef.current, {
        center: [56.3287, 44.002], // Нижний Новгород
        zoom: 11,
        controls: ['zoomControl', 'fullscreenControl']
      });

      // Добавляем метки для каждой квартиры
      apartments.forEach((apt) => {
        // Генерируем случайные координаты рядом с центром
        const lat = 56.3287 + (Math.random() - 0.5) * 0.1;
        const lon = 44.002 + (Math.random() - 0.5) * 0.1;

        const placemark = new window.ymaps.Placemark(
          [lat, lon],
          {
            balloonContent: `
              <div style="padding: 10px; max-width: 250px;">
                <h3 style="margin: 0 0 8px; font-size: 16px;">${apt.title}</h3>
                <p style="margin: 0 0 8px; font-size: 14px; color: #666;">${apt.location}</p>
                <p style="margin: 0; font-size: 18px; font-weight: bold; color: #FF8B5A;">${apt.price.toLocaleString()} ₽/сутки</p>
              </div>
            `
          },
          {
            preset: 'islands#orangeDotIcon',
            iconColor: '#FF8B5A'
          }
        );

        placemark.events.add('click', () => {
          onApartmentClick(apt);
        });

        map.geoObjects.add(placemark);
      });
    });
  }, [apartments, onApartmentClick]);

  return (
    <div className="map-view">
      <div ref={mapRef} className="map-container" />
      {typeof window.ymaps === 'undefined' && (
        <div className="map-placeholder">
          <p>Карта загружается...</p>
        </div>
      )}
    </div>
  );
}
