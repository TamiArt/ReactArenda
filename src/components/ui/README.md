# UI Компоненты - Документация

Этот каталог содержит переиспользуемые UI компоненты для приложения аренды квартир.
Все компоненты построены на базе **shadcn/ui** и **Radix UI**.

## Библиотеки

- **@radix-ui/***: доступные (accessible) компоненты с поддержкой клавиатуры и скринридеров
- **class-variance-authority (CVA)**: управление вариантами стилей
- **lucide-react**: иконки
- **sonner**: toast уведомления
- **tailwindcss**: утилитарный CSS фреймворк

## Структура компонентов

### 📦 Основные компоненты (используются в проекте)

#### Button (button.tsx)
**Где:** Header, HeroSection, FilterSection, модальные окна  
**Назначение:** Универсальная кнопка с вариантами стилей  
**Варианты:** default, destructive, outline, secondary, ghost, link  
**Размеры:** default, sm, lg, icon

#### Input (input.tsx)
**Где:** HeroSection, SearchBar, ApartmentModal  
**Назначение:** Поле ввода (текст, дата, email и т.д.)  
**Типы:** text, date, email, password, number, tel

#### Badge (badge.tsx)
**Где:** ApartmentCard, FilterSection  
**Назначение:** Метки и теги ("Популярное", "Премиум", "Wi-Fi")  
**Варианты:** default, secondary, destructive, outline

#### Card (card.tsx)
**Где:** ApartmentCard, ReviewsSection, HowItWorksSection  
**Назначение:** Контейнер для группировки контента  
**Подкомпоненты:** CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction

#### Dialog (dialog.tsx)
**Где:** ApartmentModal  
**Назначение:** Модальное окно  
**Подкомпоненты:** DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter

#### Slider (slider.tsx)
**Где:** AdvancedFilters (диапазон цен)  
**Назначение:** Ползунок для выбора значения или диапазона  
**Особенности:** Поддержка одиночного значения и диапазона

#### Checkbox (checkbox.tsx)
**Где:** AdvancedFilters (удобства, районы)  
**Назначение:** Флажок для множественного выбора  
**Состояния:** checked, unchecked, indeterminate

#### Toaster (sonner.tsx)
**Где:** App.tsx (корень приложения)  
**Назначение:** Всплывающие уведомления  
**Использование:** `toast.success()`, `toast.error()`, `toast.loading()`

---

### 🔧 Вспомогательные файлы

#### utils.ts
**Назначение:** Утилиты для работы с классами  
**Функция:** `cn()` - объединяет и условно применяет CSS классы

#### use-mobile.ts
**Назначение:** Хук для определения мобильного устройства  
**Использование:** `const isMobile = useMobile()`

---

### 📚 Остальные компоненты (доступны, но не используются)

Эти компоненты предоставлены shadcn/ui и могут быть использованы при расширении функционала:

#### Формы
- **form.tsx**: обертка для форм с валидацией (react-hook-form)
- **label.tsx**: метки для полей ввода
- **textarea.tsx**: многострочное поле ввода
- **select.tsx**: выпадающий список
- **radio-group.tsx**: группа радио-кнопок
- **switch.tsx**: переключатель on/off
- **input-otp.tsx**: поле для OTP кодов

#### Навигация
- **navigation-menu.tsx**: навигационное меню
- **menubar.tsx**: меню в стиле приложений
- **breadcrumb.tsx**: хлебные крошки
- **pagination.tsx**: пагинация
- **tabs.tsx**: вкладки

#### Оверлеи
- **sheet.tsx**: боковая панель
- **drawer.tsx**: выдвигающаяся панель
- **popover.tsx**: всплывающее окно
- **hover-card.tsx**: карточка при наведении
- **tooltip.tsx**: подсказка при наведении
- **context-menu.tsx**: контекстное меню
- **dropdown-menu.tsx**: выпадающее меню
- **alert-dialog.tsx**: диалог подтверждения

#### Отображение данных
- **table.tsx**: таблица
- **chart.tsx**: графики (recharts)
- **carousel.tsx**: карусель изображений
- **avatar.tsx**: аватар пользователя
- **skeleton.tsx**: скелетон для загрузки
- **progress.tsx**: индикатор прогресса
- **separator.tsx**: разделитель

#### Контейнеры
- **accordion.tsx**: аккордеон (раскрывающиеся секции)
- **collapsible.tsx**: сворачиваемый контент
- **scroll-area.tsx**: область с прокруткой
- **resizable.tsx**: изменяемые панели
- **sidebar.tsx**: боковая панель
- **aspect-ratio.tsx**: контейнер с заданными пропорциями

#### Информация
- **alert.tsx**: информационное сообщение
- **command.tsx**: командная палитра (⌘K)
- **toggle.tsx**: кнопка-переключатель
- **toggle-group.tsx**: группа переключателей

---

## Как использовать компоненты

### 1. Импорт компонента
```tsx
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
```

### 2. Использование с вариантами
```tsx
// Кнопки
<Button variant="default">Забронировать</Button>
<Button variant="outline">Отмена</Button>
<Button variant="ghost" size="icon">
  <HeartIcon />
</Button>

// Бейджи
<Badge>Популярное</Badge>
<Badge variant="secondary">Премиум</Badge>
<Badge variant="outline">Wi-Fi</Badge>
```

### 3. Композиция компонентов
```tsx
<Card>
  <CardHeader>
    <CardTitle>Уютная квартира</CardTitle>
    <CardDescription>Нижегородский район</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Описание квартиры...</p>
  </CardContent>
  <CardFooter>
    <Button>Забронировать</Button>
  </CardFooter>
</Card>
```

### 4. Toast уведомления
```tsx
import { toast } from "sonner";

// Успех
toast.success("Квартира забронирована!");

// Ошибка
toast.error("Не удалось выполнить действие");

// Загрузка
const id = toast.loading("Обработка...");
// Позже
toast.success("Готово!", { id });
```

---

## Стилизация

Все компоненты используют CSS переменные из `styles/globals.css`:

```css
--primary: #FF8B5A;        /* Персиковый */
--secondary: #C85A3C;      /* Терракотовый */
--accent: #FFD4B8;         /* Кремовый */
--background: #FFFFFF;     /* Белый */
--foreground: #000000;     /* Черный текст */
```

### Кастомизация стилей

Через className:
```tsx
<Button className="bg-gradient-to-r from-primary to-secondary">
  Кнопка с градиентом
</Button>
```

Через inline стили:
```tsx
<Input style={{ borderRadius: '20px' }} />
```

---

## Доступность (Accessibility)

Все компоненты Radix UI поддерживают:
- ✅ Клавиатурную навигацию (Tab, Enter, Space, Arrows)
- ✅ Screen readers (aria-атрибуты)
- ✅ Focus management (логичный порядок фокуса)
- ✅ Disabled состояния
- ✅ Валидацию (aria-invalid)

---

## Адаптивность

Компоненты автоматически адаптируются под размер экрана:
- Mobile-first подход
- Responsive классы Tailwind (sm:, md:, lg:, xl:)
- Touch-friendly размеры на мобильных

---

## Темная тема

Поддержка темной темы через next-themes:
```tsx
// Автоматически применяются dark: классы
<Button className="bg-primary dark:bg-primary/80">
  Кнопка
</Button>
```

---

## Производительность

- **Tree-shaking**: импортируются только используемые компоненты
- **Lazy loading**: компоненты загружаются по требованию
- **Мемоизация**: React.memo для тяжелых компонентов
- **CSS-in-JS отсутствует**: только Tailwind классы

---

## Добавление новых компонентов

Если нужен новый shadcn компонент:

1. Скопировать код компонента из https://ui.shadcn.com/
2. Создать файл в `/components/ui/`
3. Добавить импорты зависимостей
4. Использовать в проекте

Пример:
```bash
# Если бы использовался shadcn CLI
npx shadcn-ui@latest add accordion
```

---

## Отладка

### Проблемы с импортом
```tsx
// ❌ Неправильно
import { Button } from "components/ui/button";

// ✅ Правильно
import { Button } from "./components/ui/button";
```

### Конфликты стилей
```tsx
// Используйте cn() для объединения классов
import { cn } from "./components/ui/utils";

<Button className={cn("my-custom-class", props.className)} />
```

---

## Поддержка браузеров

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ iOS Safari 14+
- ✅ Android Chrome 90+

---

## Ссылки

- **shadcn/ui**: https://ui.shadcn.com/
- **Radix UI**: https://www.radix-ui.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **CVA**: https://cva.style/
- **Lucide Icons**: https://lucide.dev/
- **Sonner**: https://sonner.emilkowal.ski/

---

## Лицензия

MIT License - свободное использование в коммерческих и некоммерческих проектах.
