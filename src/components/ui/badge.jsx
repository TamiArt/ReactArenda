/**
 * Файл: badge.jsx
 * Компонент: Badge - Бейдж (метка, тег)
 * 
 * Назначение:
 * Небольшая метка для выделения важной информации, статусов или категорий.
 * Компактный UI элемент для визуального акцента.
 * 
 * Где используется:
 * - ApartmentCard: бейджи "Популярное", "Премиум", "Новинка", "Для бизнеса"
 * - FilterSection: быстрые фильтры (Wi-Fi, Кухня, Стиральная машина и т.д.)
 * - Статусы бронирований: "Подтверждено", "Ожидает", "Отменено"
 * 
 * Поддерживаемые пропсы:
 * @param {string} variant - Вариант стиля:
 *   - "default" (по умолчанию): основной цвет (персиковый градиент)
 *   - "secondary": вторичный цвет (терракотовый)
 *   - "destructive": красный для негативных статусов
 *   - "outline": контурный бейдж с прозрачным фоном
 * @param {boolean} asChild - Если true, рендерит дочерний элемент вместо <span>
 * @param {string} className - Дополнительные CSS классы
 * 
 * Примеры использования:
 * <Badge>Популярное</Badge>
 * <Badge variant="secondary">Премиум</Badge>
 * <Badge variant="outline">Wi-Fi</Badge>
 * 
 * Зависимости:
 * - @radix-ui/react-slot: для рендера как другой элемент
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import "./badge.css";

/**
 * Компонент Badge
 * Создает небольшую метку с заданным стилем
 */
function Badge({
  className = "",
  variant = "default",
  asChild = false,
  ...props
}) {
  // Если asChild=true, используем Slot для рендера дочернего элемента
  const Comp = asChild ? Slot : "span";

  // Формируем классы для бейджа на основе variant
  const badgeClasses = [
    "badge",
    `badge-${variant}`,
    className
  ].filter(Boolean).join(" ");

  return (
    <Comp
      data-slot="badge"
      className={badgeClasses}
      {...props}
    />
  );
}

export { Badge };
