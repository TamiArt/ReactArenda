# Структура компонентов приложения

Полная документация по структуре и расположению всех компонентов сайта аренды квартир в Нижнем Новгороде.

---

## 🏗️ Иерархия компонентов

```
App.tsx (Корневой компонент)
├── Header.tsx (Липкая шапка сайта)
├── Main (Основной контент)
│   ├── NewHomePage.tsx (Главная страница /)
│   │   ├── HeroSection.tsx
│   │   ├── SearchBar.tsx (не используется на главной)
│   │   ├── FeaturedApartments (6 карточек)
│   │   │   └── ApartmentCard.tsx × 6
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   └── NNSection.tsx
│   │
│   └── NewCatalogPage.tsx (Страница каталога /catalog)
│       ├── SearchBar.tsx
│       ├── FilterSection.tsx
│       ├── Layout (2 колонки)
│       │   ├── AdvancedFilters.tsx (левая колонка)
│       │   └── MapView.tsx (правая колонка)
│       ├── Grid (сетка квартир)
│       │   └── ApartmentCard.tsx × 12
│       └── ApartmentModal.tsx (открывается при клике)
│
├── Footer.tsx (Подвал сайта)
└── Toaster (Всплывающие уведомления)
```

---

## 📄 Детальное описание страниц

### Главная страница (NewHomePage.tsx)

**Роут:** `/` (по умолчанию)  
**Файл:** `/pages/NewHomePage.tsx`

#### Секции по порядку:

1. **HeroSection** (`components/HeroSection.tsx`)
   - Расположение: Первый экран (верхняя часть страницы)
   - Содержит: Заголовок, форму поиска, фоновое изображение
   - Изображение: Уютный интерьер квартиры (полупрозрачное)
   - Кнопка: "Найти квартиру в Нижнем Новгороде" → переход в каталог

2. **Featured Apartments** (Лучшие предложения)
   - Расположение: Сразу под Hero секцией
   - Компонент: 6× `ApartmentCard.tsx`
   - Данные: Из `featuredApartments` (data/apartments.ts)
   - Фильтр: Только квартиры с бейджами "Популярное", "Премиум", "Для бизнеса"
   - Сетка: 3 колонки на десктопе, 1 на мобильных

3. **FeaturesSection** (`components/FeaturesSection.tsx`)
   - Расположение: После Featured Apartments
   - Содержит: 4 карточки преимуществ
   - Иконки: Щит, Часы, Звезда, Наушники
   - Заголовок: "Почему выбирают нас"

4. **HowItWorksSection** (`components/HowItWorksSection.tsx`)
   - Расположение: Середина страницы
   - Содержит: 3 шага процесса бронирования
   - Шаги: "Выберите", "Забронируйте", "Заселитесь"
   - Визуализация: Карточки с номерами 01, 02, 03

5. **ReviewsSection** (`components/ReviewsSection.tsx`)
   - Расположение: Перед секцией о городе
   - Содержит: 6 отзывов клиентов
   - Сетка: 3 колонки на десктопе
   - Данные: Имя, город, рейтинг 5★, текст отзыва, аватар с инициалами

6. **NNSection** (`components/NNSection.tsx`)
   - Расположение: Последняя секция перед футером
   - Содержит: Информация о Нижнем Новгороде
   - Изображение: Панорамное ��ото набережной Волги
   - Статистика: 800+ лет истории, 1.2М жителей, 200+ достопримечательностей
   - 4 карточки особенностей города

---

### Страница каталога (NewCatalogPage.tsx)

**Роут:** `/catalog` (через hash `#catalog`)  
**Файл:** `/pages/NewCatalogPage.tsx`

#### Структура страницы:

1. **Заголовок** 
   - Текст: "Квартиры в Нижнем Новгороде"
   - Подзаголовок: Количество квартир

2. **SearchBar** (`components/SearchBar.tsx`)
   - Расположение: Под заголовком
   - Поля: Заезд, Выезд, Гости, Район
   - Кнопка: "Найти"
   - Быстрые фильтры: У Кремля, С видом на Волгу, Для бизнеса и т.д.

3. **FilterSection** (`components/FilterSection.tsx`)
   - Расположение: Липкая панель под SearchBar
   - Содержит: Быстрые фильтры (бейджи), сортировка, кнопка расширенных фильтров

4. **Layout (2 колонки)**

   **Левая колонка (1/4 ширины):**
   - **AdvancedFilters** (`components/AdvancedFilters.tsx`)
     - Фильтр по цене: Слайдер 1000-15000 ₽
     - Количество комнат: Кнопки 1, 2, 3, 4+
     - Удобства: Чекбоксы (Wi-Fi, Кухня и т.д.)
     - Районы: Чекбоксы (8 районов НН)
     - Кнопки: "Сбросить", "Применить"

   **Правая колонка (3/4 ширины):**
   - **MapView** (`components/MapView.tsx`)
     - Карта Нижнего Новгорода (заглушка)
     - Маркеры квартир с ценами
     - Всплывающие подсказки при клике

5. **Сетка квартир**
   - 12× `ApartmentCard.tsx`
   - Данные: Из `allApartments` (data/apartments.ts)
   - Сетка: 3 колонки на десктопе, 2 на планшете, 1 на мобильных
   - При клике: Открывается `ApartmentModal`

6. **ApartmentModal** (`components/ApartmentModal.tsx`)
   - Триггер: Клик по карточке квартиры
   - Содержит:
     - Галерея фотографий с навигацией
     - Подробная информация о квартире
     - Рейтинг и отзывы
     - Список удобств
     - Форма бронирования (даты, гости)
     - Кнопка "Забронировать"

---

## 🎨 UI Компоненты (components/ui/)

### Активно используемые:

| Компонент | Где используется | Назначение |
|-----------|------------------|------------|
| **Button** | Везде | Кнопки (Войти, Забронировать и т.д.) |
| **Input** | HeroSection, SearchBar, Модалка | Поля ввода |
| **Badge** | ApartmentCard, FilterSection | Метки (Популярное, Wi-Fi) |
| **Card** | ApartmentCard, Reviews, HowItWorks | Контейнеры |
| **Dialog** | ApartmentModal | Модальные окна |
| **Slider** | AdvancedFilters | Ползунок для цены |
| **Checkbox** | AdvancedFilters | Выбор удобств и районов |
| **Toaster** | App.tsx | Всплывающие уведомления |

### Доступные (не используются):

Accordion, Alert, AlertDialog, AspectRatio, Avatar, Breadcrumb, Calendar, Carousel, Chart, Collapsible, Command, ContextMenu, Drawer, DropdownMenu, Form, HoverCard, InputOTP, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip

Полное описание в `/components/ui/README.md`

---

## 🖼️ Изображения

Все изображения загружаются с **Unsplash**.

### Расположение изображений:

| Изображение | Компонент | Где на странице |
|-------------|-----------|-----------------|
| Уютный интерьер | HeroSection | Фон главной страницы |
| Набережная Волги | NNSection | Панорамное фото о городе |
| 12 фото квартир | ApartmentCard × 12 | Карточки в каталоге |

**Компонент для загрузки:**  
`ImageWithFallback.tsx` - обработка ошибок, placeholder при неудаче

Полная информация в `/IMAGES_INFO.md`

---

## 📊 Данные (data/apartments.ts)

### Интерфейс Apartment:
```typescript
{
  id: number;          // Уникальный ID
  image: string;       // URL фото с Unsplash
  title: string;       // Название квартиры
  location: string;    // Район
  price: number;       // Цена за сутки
  rating: number;      // Рейтинг (4.7-5.0)
  reviews: number;     // Количество отзывов
  guests: number;      // Макс. гостей
  rooms: number;       // Количество комнат
  badge?: string;      // "Популярное", "Премиум", "Новинка"
  description?: string;
  amenities?: string[];
  images?: string[];
  lat?: number;        // Координаты для карты
  lng?: number;
}
```

### Экспорты:
- **allApartments** (12 квартир) - полный каталог
- **featuredApartments** (6 квартир) - для главной страницы

---

## 🗺️ Навигация

### Роутинг:
```typescript
const [currentPage, setCurrentPage] = useState('home');

// Переключение страниц
onNavigate('home')    // → Главная страница
onNavigate('catalog') // → Каталог квартир
```

### URL:
- `/` или `#` - Главная страница
- `/#catalog` - Страница каталога

### Прокрутка к якорям:
```typescript
// Якоря на главной странице
#how-it-works  // → HowItWorksSection
#reviews       // → ReviewsSection
#contact       // → Footer
```

---

## 🎯 Интерактивность

### Главная страница:

1. **Кнопка "Найти квартиру"** (HeroSection)
   - Действие: `onNavigate('catalog')`
   - Переход на страницу каталога

2. **Карточки квартир** (Featured Apartments)
   - Hover: Увеличение и тень
   - Клик: Переход в каталог (будущее: открытие модалки)

3. **Кнопка "Избранное"** (на карточках)
   - Действие: Добавление в избранное (будущее)
   - Иконка: Сердце

### Страница каталога:

1. **Форма поиска** (SearchBar)
   - Действие: Фильтрация по датам, гостям, району
   - Submit: Применение фильтров

2. **Быстрые фильтры** (FilterSection)
   - Клик по бейджу: Фильтрация по критерию
   - Сортировка: Dropdown с 5 опциями

3. **Расширенные фильтры** (AdvancedFilters)
   - Слайдер цены: Диапазон 1000-15000 ₽
   - Кнопки комнат: Множественный выбор
   - Чекбоксы: Удобства и районы
   - Кнопка "Применить": Применение всех фильтров
   - Кнопка "Сбросить": Очистка фильтров

4. **Карта** (MapView)
   - Клик по маркеру: Выделение квартиры
   - Подсказка: Название, адрес, цена

5. **Карточка квартиры** (ApartmentCard)
   - Hover: Увеличение и тень
   - Клик: Открытие модального окна
   - Кнопка сердца: Добавление в избранное

6. **Модальное окно** (ApartmentModal)
   - Галерея: Навигация между фото
   - Миниатюры: Быстрый переход к фото
   - Форма бронирования: Выбор дат и гостей
   - Кнопка "Забронировать": Отправка брони (будущее)

---

## 🔄 Состояния (State)

### App.tsx:
```typescript
const [currentPage, setCurrentPage] = useState('home');
```

### NewCatalogPage.tsx:
```typescript
const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
const [isModalOpen, setIsModalOpen] = useState(false);
```

### AdvancedFilters.tsx:
```typescript
const [priceRange, setPriceRange] = useState<[number, number]>([1000, 10000]);
const [selectedRooms, setSelectedRooms] = useState<number[]>([]);
const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
const [isExpanded, setIsExpanded] = useState(true);
```

### MapView.tsx:
```typescript
const [selectedId, setSelectedId] = useState<number | null>(null);
```

### ApartmentModal.tsx:
```typescript
const [selectedImageIndex, setSelectedImageIndex] = useState(0);
const [checkInDate, setCheckInDate] = useState("");
const [checkOutDate, setCheckOutDate] = useState("");
const [guestsCount, setGuestsCount] = useState(2);
```

---

## 🎨 Дизайн система

### Цвета (styles/globals.css):
```css
--primary: #FF8B5A;        /* Персиковый (Pantone 2025) */
--secondary: #C85A3C;      /* Терракотовый */
--accent: #FFD4B8;         /* Кремовый */
--background: #FFFFFF;     /* Белый */
--foreground: #000000;     /* Черный */
```

### Скругления:
- Кнопки: `rounded-md` (6px)
- Карточки: `rounded-xl` (12px)
- Модальные окна: `rounded-3xl` (24px)

### Тени:
- `shadow-warm`: Теплая тень для карточек
- `shadow-warm-lg`: Большая теплая тень при hover

### Анимации:
- `transition-all`: Плавные переходы
- `hover:scale-105`: Увеличение при hover
- `animate-fade-in-up`: Появление снизу вверх

---

## 📱 Адаптивность

### Breakpoints (Tailwind):
- **Mobile**: < 768px (1 колонка)
- **Tablet**: 768-1024px (2 колонки)
- **Desktop**: > 1024px (3 колонки)

### Компоненты:

| Компонент | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Header | Гамбургер меню | Полное меню | Полное меню |
| Featured Apartments | 1 колонка | 2 колонки | 3 колонки |
| Features | 1 колонка | 2 колонки | 4 колонки |
| Reviews | 1 колонка | 2 колонки | 3 колонки |
| Catalog Grid | 1 колонка | 2 колонки | 3 колонки |
| AdvancedFilters | Сворачивается | Сворачивается | Всегда видна |

---

## 🚀 Производительность

### Оптимизации:

1. **Lazy Loading изображений**
   - Атрибут `loading="lazy"` на всех изображениях
   - Загрузка по мере прокрутки

2. **Мемоизация**
   - `useMemo` для вычисления значений слайдера
   - `React.memo` для тяжелых компонентов (будущее)

3. **Виртуализация**
   - Пока нет, но можно добавить для больших списков
   - react-virtual для каталога (будущее)

4. **Code Splitting**
   - Динамический импорт для модальных окон (будущее)
   - Lazy loading страниц

---

## 🛠️ Разработка

### Добавление новой квартиры:

1. Открыть `data/apartments.ts`
2. Добавить объект в массив `allApartments`
3. Добавить бейдж для попадания в `featuredApartments` (опционально)

### Добавле��ие нового фильтра:

1. Добавить состояние в `AdvancedFilters.tsx`
2. Создать UI элемент (чекбокс, кнопка и т.д.)
3. Добавить функцию toggle/change
4. Обновить интерфейс `FilterState`
5. Передать в `onFilterChange`

### Добавление новой секции:

1. Создать компонент в `components/`
2. Импортировать в `NewHomePage.tsx`
3. Добавить в нужное место между секциями
4. Добавить декоративные элементы (blur-круги)

---

## 📝 TODO / Будущие улучшения

- [ ] Реальная интеграция с картой (Яндекс.Карты или Google Maps)
- [ ] Backend для бронирований (Supabase)
- [ ] Аутентификация пользователей
- [ ] Система избранного
- [ ] Реальные отзывы из БД
- [ ] Календарь доступности квартир
- [ ] Онлайн-оплата
- [ ] Чат с хозяином
- [ ] Email уведомления
- [ ] Админ-панель для хозяев

---

## 📞 Контакты

При возникновении вопросов по структуре компонентов, обратитесь к:
- `/components/ui/README.md` - документация UI компонентов
- `/IMAGES_INFO.md` - информация об изображениях
- Этому файлу - общая структура приложения
