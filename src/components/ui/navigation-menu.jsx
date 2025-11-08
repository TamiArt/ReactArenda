/**
 * Файл: navigation-menu.jsx
 * Компонент: NavigationMenu - Навигационное меню
 * 
 * Назначение:
 * Главное навигационное меню сайта с подменю и dropdown.
 * 
 * Где используется:
 * - Header: главное меню навигации
 */

"use client";

import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { ChevronDownIcon } from "lucide-react";
import "./navigation-menu.css";

function NavigationMenu({
  className = "",
  children,
  viewport = true,
  ...props
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={`navigation-menu ${className}`.trim()}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({ className = "", ...props }) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={`navigation-menu-list ${className}`.trim()}
      {...props}
    />
  );
}

function NavigationMenuItem({ className = "", ...props }) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={`navigation-menu-item ${className}`.trim()}
      {...props}
    />
  );
}

function NavigationMenuTrigger({
  className = "",
  children,
  ...props
}) {
  return (
    <NavigationMenuPrimitive.Trigger
      className={`navigation-menu-trigger ${className}`.trim()}
      {...props}
    >
      {children}
      <ChevronDownIcon className="navigation-menu-chevron" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({ className = "", ...props }) {
  return (
    <NavigationMenuPrimitive.Content
      className={`navigation-menu-content ${className}`.trim()}
      {...props}
    />
  );
}

function NavigationMenuLink({ className = "", ...props }) {
  return (
    <NavigationMenuPrimitive.Link
      className={`navigation-menu-link ${className}`.trim()}
      {...props}
    />
  );
}

function NavigationMenuViewport({ className = "", ...props }) {
  return (
    <div className="navigation-menu-viewport-wrapper">
      <NavigationMenuPrimitive.Viewport
        className={`navigation-menu-viewport ${className}`.trim()}
        {...props}
      />
    </div>
  );
}

function NavigationMenuIndicator({ className = "", ...props }) {
  return (
    <NavigationMenuPrimitive.Indicator
      className={`navigation-menu-indicator ${className}`.trim()}
      {...props}
    >
      <div className="navigation-menu-indicator-arrow" />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};
