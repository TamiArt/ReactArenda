/**
 * Файл: card.jsx
 * Компонент: Card - Карточка (контейнер)
 * 
 * Назначение:
 * Универсальный контейнер для группировки связанного контента.
 * Состоит из нескольких подкомпонентов для структурирования содержимого.
 * 
 * Где используется:
 * - ApartmentCard: основная карточка квартиры в каталоге
 * - FeaturesSection: карточки преимуществ
 * - HowItWorksSection: карточки шагов процесса бронирования
 * - ReviewsSection: карточки отзывов клиентов
 * 
 * Структура Card:
 * <Card>                    - Основной контейнер
 *   <CardHeader>            - Шапка с заголовком
 *     <CardTitle>           - Заголовок карточки
 *     <CardDescription>     - Подзаголовок/описание
 *     <CardAction>          - Действия в шапке (кнопки)
 *   </CardHeader>
 *   <CardContent>           - Основной контент
 *   <CardFooter>            - Подвал с кнопками/действиями
 * </Card>
 * 
 * Поддерживаемые пропсы:
 * @param {string} className - Дополнительные CSS классы
 * @param {React.ReactNode} children - Дочерние элементы
 * @param {function} onClick - Обработчик клика (для кликабельных карточек)
 */

import * as React from "react";
import "./card.css";

/**
 * Card - Основной контейнер карточки
 * Базовый контейнер с рамкой, скругленными углами и светлым фоном
 */
function Card({ className = "", ...props }) {
  return (
    <div
      data-slot="card"
      className={`card ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardHeader - Шапка карточки
 * Верхняя часть с заголовком и опциональными действиями
 */
function CardHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="card-header"
      className={`card-header ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardTitle - Заголовок карточки
 * Главный текст в шапке карточки
 */
function CardTitle({ className = "", ...props }) {
  return (
    <h4
      data-slot="card-title"
      className={`card-title ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardDescription - Описание карточки
 * Дополнительный текст под заголовком (более блеклый цвет)
 */
function CardDescription({ className = "", ...props }) {
  return (
    <p
      data-slot="card-description"
      className={`card-description ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardAction - Блок действий в шапке
 * Кнопки или иконки в правом верхнем углу карточки
 * Например: кнопка "Избранное" в ApartmentCard
 */
function CardAction({ className = "", ...props }) {
  return (
    <div
      data-slot="card-action"
      className={`card-action ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardContent - Основной контент карточки
 * Основная часть между шапкой и подвалом
 */
function CardContent({ className = "", ...props }) {
  return (
    <div
      data-slot="card-content"
      className={`card-content ${className}`.trim()}
      {...props}
    />
  );
}

/**
 * CardFooter - Подвал карточки
 * Нижняя часть с кнопками или дополнительной информацией
 * Например: цена и кнопка "Забронировать"
 */
function CardFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="card-footer"
      className={`card-footer ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
