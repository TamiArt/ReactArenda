/**
 * Файл: pagination.jsx
 * Компонент: Pagination - Пагинация
 * 
 * Назначение:
 * Навигация по страницам с кнопками "Назад", "Вперед" и номерами страниц.
 * 
 * Где используется:
 * - NewCatalogPage: навигация по списку квартир
 */

import * as React from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import "./pagination.css";

function Pagination({ className = "", ...props }) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={`pagination ${className}`.trim()}
      {...props}
    />
  );
}

function PaginationContent({ className = "", ...props }) {
  return (
    <ul
      data-slot="pagination-content"
      className={`pagination-content ${className}`.trim()}
      {...props}
    />
  );
}

function PaginationItem({ ...props }) {
  return <li data-slot="pagination-item" {...props} />;
}

function PaginationLink({
  className = "",
  isActive = false,
  size = "icon",
  ...props
}) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={`pagination-link ${isActive ? "pagination-link-active" : "pagination-link-ghost"} pagination-link-${size} ${className}`.trim()}
      {...props}
    />
  );
}

function PaginationPrevious({ className = "", ...props }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={`pagination-prev ${className}`.trim()}
      {...props}
    >
      <ChevronLeftIcon className="pagination-icon" />
      <span className="pagination-text">Назад</span>
    </PaginationLink>
  );
}

function PaginationNext({ className = "", ...props }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={`pagination-next ${className}`.trim()}
      {...props}
    >
      <span className="pagination-text">Вперед</span>
      <ChevronRightIcon className="pagination-icon" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className = "", ...props }) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={`pagination-ellipsis ${className}`.trim()}
      {...props}
    >
      <MoreHorizontalIcon className="pagination-ellipsis-icon" />
      <span className="sr-only">Еще страницы</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
