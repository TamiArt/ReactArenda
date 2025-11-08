/**
 * Файл: use-mobile.js
 * Хук: useIsMobile - Определение мобильного устройства
 * 
 * Описание:
 * React хук для определения, является ли текущее устройство мобильным.
 * Использует breakpoint 768px (стандарт для планшетов и мобильных).
 * 
 * Где используется:
 * - Sheet: выбор между drawer и dialog на мобильных
 * - Header: отображение мобильного меню
 * - NewCatalogPage: переключение между списком и картой
 * - MapView: адаптация карты под мобильные устройства
 * 
 * Пример использования:
 * import { useIsMobile } from "./components/ui/use-mobile.js";
 * 
 * function MyComponent() {
 *   const isMobile = useIsMobile();
 *   
 *   return (
 *     <div>
 *       {isMobile ? <MobileView /> : <DesktopView />}
 *     </div>
 *   );
 * }
 */

import * as React from "react";

const MOBILE_BREAKPOINT = 768;

/**
 * useIsMobile - Хук для определения мобильного устройства
 * 
 * @returns {boolean} - true если ширина экрана < 768px
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
