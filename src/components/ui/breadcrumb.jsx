/**
 * Файл: breadcrumb.jsx
 * Компонент: Breadcrumb - Хлебные крошки
 * 
 * Назначение:
 * Навигационная цепочка для отображения текущего местоположения в иерархии сайта.
 * 
 * Где используется:
 * - NewCatalogPage: Главная / Каталог / Квартиры в Нижнем Новгороде
 * - ApartmentModal: Главная / Каталог / Студия в центре
 */

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import "./breadcrumb.css";

function Breadcrumb({ ...props }) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className = "", ...props }) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={`breadcrumb-list ${className}`.trim()}
      {...props}
    />
  );
}

function BreadcrumbItem({ className = "", ...props }) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={`breadcrumb-item ${className}`.trim()}
      {...props}
    />
  );
}

function BreadcrumbLink({
  asChild = false,
  className = "",
  ...props
}) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={`breadcrumb-link ${className}`.trim()}
      {...props}
    />
  );
}

function BreadcrumbPage({ className = "", ...props }) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={`breadcrumb-page ${className}`.trim()}
      {...props}
    />
  );
}

function BreadcrumbSeparator({
  children,
  className = "",
  ...props
}) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={`breadcrumb-separator ${className}`.trim()}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

function BreadcrumbEllipsis({
  className = "",
  ...props
}) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={`breadcrumb-ellipsis ${className}`.trim()}
      {...props}
    >
      <MoreHorizontal className="breadcrumb-ellipsis-icon" />
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
