/**
 * Файл: table.jsx
 * Компонент: Table - Таблица
 */

"use client";

import * as React from "react";
import "./table.css";

function Table({ className = "", ...props }) {
  return (
    <div data-slot="table-container" className="table-container">
      <table
        data-slot="table"
        className={`table ${className}`.trim()}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className = "", ...props }) {
  return (
    <thead
      data-slot="table-header"
      className={`table-header ${className}`.trim()}
      {...props}
    />
  );
}

function TableBody({ className = "", ...props }) {
  return (
    <tbody
      data-slot="table-body"
      className={`table-body ${className}`.trim()}
      {...props}
    />
  );
}

function TableFooter({ className = "", ...props }) {
  return (
    <tfoot
      data-slot="table-footer"
      className={`table-footer ${className}`.trim()}
      {...props}
    />
  );
}

function TableRow({ className = "", ...props }) {
  return (
    <tr
      data-slot="table-row"
      className={`table-row ${className}`.trim()}
      {...props}
    />
  );
}

function TableHead({ className = "", ...props }) {
  return (
    <th
      data-slot="table-head"
      className={`table-head ${className}`.trim()}
      {...props}
    />
  );
}

function TableCell({ className = "", ...props }) {
  return (
    <td
      data-slot="table-cell"
      className={`table-cell ${className}`.trim()}
      {...props}
    />
  );
}

function TableCaption({ className = "", ...props }) {
  return (
    <caption
      data-slot="table-caption"
      className={`table-caption ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
