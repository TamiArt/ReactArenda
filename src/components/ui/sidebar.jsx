/**
 * Файл: sidebar.jsx
 * Компонент: Sidebar - Боковая панель
 * 
 * Назначение:
 * Боковая навигационная панель для приложения.
 * Обычно используется в админ-панелях и дашбордах.
 */

"use client";

import * as React from "react";
import "./sidebar.css";

function Sidebar({ className = "", ...props }) {
  return (
    <aside
      data-slot="sidebar"
      className={`sidebar ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarHeader({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-header"
      className={`sidebar-header ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarContent({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-content"
      className={`sidebar-content ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarFooter({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-footer"
      className={`sidebar-footer ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarGroup({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-group"
      className={`sidebar-group ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarGroupLabel({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={`sidebar-group-label ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarGroupContent({ className = "", ...props }) {
  return (
    <div
      data-slot="sidebar-group-content"
      className={`sidebar-group-content ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarMenu({ className = "", ...props }) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={`sidebar-menu ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarMenuItem({ className = "", ...props }) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={`sidebar-menu-item ${className}`.trim()}
      {...props}
    />
  );
}

function SidebarMenuButton({ className = "", asChild = false, ...props }) {
  const Comp = asChild ? "span" : "button";
  return (
    <Comp
      data-slot="sidebar-menu-button"
      className={`sidebar-menu-button ${className}`.trim()}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
};
