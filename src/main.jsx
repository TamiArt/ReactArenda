/**
 * Точка входа в приложение.
 * Создаёт корневой React-контейнер и рендерит основной компонент App.
 * Подключает глобальные стили из index.css.
 * Используется сборщиком (Vite) как точка старта.
 */

import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(<App />);