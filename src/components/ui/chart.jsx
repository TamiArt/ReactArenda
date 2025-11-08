/**
 * Файл: chart.jsx
 * Компонент: Chart - Графики и диаграммы
 * 
 * Назначение:
 * Отображение графиков, диаграмм и статистики.
 * Использует библиотеку Recharts.
 * 
 * Где используется:
 * - Статистика бронирований (будущая функция)
 * - Динамика цен (будущая функция)
 * 
 * Примечание:
 * Требует библиотеку recharts: npm install recharts@2.15.2
 * 
 * Пример использования:
 * import { ChartContainer } from "./components/ui/chart.jsx";
 * import { BarChart, Bar, XAxis, YAxis } from "recharts@2.15.2";
 * 
 * const chartConfig = {
 *   bookings: { label: "Бронирования", color: "#FF8B5A" }
 * };
 * 
 * <ChartContainer config={chartConfig}>
 *   <BarChart data={data}>
 *     <Bar dataKey="bookings" fill="var(--color-bookings)" />
 *   </BarChart>
 * </ChartContainer>
 */

"use client";

import * as React from "react";
import "./chart.css";

// Базовый контекст для графиков
const ChartContext = React.createContext(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

function ChartContainer({
  id,
  className = "",
  children,
  config,
  ...props
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={`chart-container ${className}`.trim()}
        {...props}
      >
        <style>
          {Object.entries(config).map(
            ([key, value]) =>
              value.color &&
              `[data-chart="${chartId}"] { --color-${key}: ${value.color}; }`
          ).join("\n")}
        </style>
        {children}
      </div>
    </ChartContext.Provider>
  );
}

function ChartTooltip({ className = "", ...props }) {
  return (
    <div
      className={`chart-tooltip ${className}`.trim()}
      {...props}
    />
  );
}

function ChartTooltipContent({ className = "", children, ...props }) {
  return (
    <div
      className={`chart-tooltip-content ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ChartLegend({ className = "", ...props }) {
  return (
    <div
      className={`chart-legend ${className}`.trim()}
      {...props}
    />
  );
}

function ChartLegendContent({ className = "", ...props }) {
  return (
    <div
      className={`chart-legend-content ${className}`.trim()}
      {...props}
    />
  );
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  useChart,
};
