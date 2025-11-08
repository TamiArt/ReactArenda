/**
 * Файл: carousel.jsx
 * Компонент: Carousel - Карусель/слайдер
 * 
 * Назначение:
 * Карусель для отображения галереи изображений или контента.
 * 
 * Где используется:
 * - ApartmentModal: галерея фотографий квартиры
 * - HomePage: отзывы клиентов
 * - NewCatalogPage: баннеры и акции
 * 
 * Примечание:
 * Базовая реализация без библиотеки embla-carousel.
 * Для полной функциональности установите: npm install embla-carousel-react
 */

"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./carousel.css";

function Carousel({
  className = "",
  children,
  orientation = "horizontal",
  ...props
}) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [childrenArray, setChildrenArray] = React.useState([]);

  React.useEffect(() => {
    const items = React.Children.toArray(children);
    setChildrenArray(items);
  }, [children]);

  const scrollPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? childrenArray.length - 1 : prev - 1));
  };

  const scrollNext = () => {
    setCurrentIndex((prev) => (prev === childrenArray.length - 1 ? 0 : prev + 1));
  };

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < childrenArray.length - 1;

  return (
    <div
      className={`carousel carousel-${orientation} ${className}`.trim()}
      {...props}
    >
      <div className="carousel-viewport">
        <div
          className="carousel-container"
          style={{
            transform: orientation === "horizontal"
              ? `translateX(-${currentIndex * 100}%)`
              : `translateY(-${currentIndex * 100}%)`,
          }}
        >
          {childrenArray.map((child, index) => (
            <div key={index} className="carousel-item">
              {child}
            </div>
          ))}
        </div>
      </div>

      <button
        className="carousel-button carousel-button-prev"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
      >
        <ArrowLeft className="carousel-button-icon" />
      </button>

      <button
        className="carousel-button carousel-button-next"
        onClick={scrollNext}
        disabled={!canScrollNext}
      >
        <ArrowRight className="carousel-button-icon" />
      </button>

      <div className="carousel-dots">
        {childrenArray.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

function CarouselContent({ className = "", ...props }) {
  return (
    <div
      className={`carousel-content ${className}`.trim()}
      {...props}
    />
  );
}

function CarouselItem({ className = "", ...props }) {
  return (
    <div
      className={`carousel-slide ${className}`.trim()}
      {...props}
    />
  );
}

function CarouselPrevious({ className = "", ...props }) {
  return (
    <button
      className={`carousel-nav carousel-nav-prev ${className}`.trim()}
      {...props}
    >
      <ArrowLeft className="carousel-nav-icon" />
    </button>
  );
}

function CarouselNext({ className = "", ...props }) {
  return (
    <button
      className={`carousel-nav carousel-nav-next ${className}`.trim()}
      {...props}
    >
      <ArrowRight className="carousel-nav-icon" />
    </button>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};
