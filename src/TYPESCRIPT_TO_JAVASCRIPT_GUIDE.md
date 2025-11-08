# Руководство по конвертации TypeScript → JavaScript

## Общая информация

Все компоненты проекта были переписаны с TypeScript (.tsx) на JavaScript (.jsx).
Визуально сайт выглядит абсолютно идентично - изменения коснулись только синтаксиса кода.

---

## Основные изменения

### 1. Расширения файлов
- ❌ `.tsx` → ✅ `.jsx`
- ❌ `.ts` → ✅ `.js`

### 2. Удалены TypeScript конструкции

#### Интерфейсы и типы
```typescript
// ❌ TypeScript
interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  // ...
}
```

```javascript
// ✅ JavaScript
/**
 * @param {Object} props
 * @param {string} props.currentPage
 * @param {Function} props.onNavigate
 */
export function Header({ currentPage, onNavigate }) {
  // ...
}
```

#### Типизация переменных
```typescript
// ❌ TypeScript
const [currentPage, setCurrentPage] = useState<string>('home');
const apartments: Apartment[] = [...];
```

```javascript
// ✅ JavaScript
const [currentPage, setCurrentPage] = useState('home');
const apartments = [...];
```

#### Функции с типами
```typescript
// ❌ TypeScript
const handleNavigate = (page: string): void => {
  setCurrentPage(page);
};
```

```javascript
// ✅ JavaScript
const handleNavigate = (page) => {
  setCurrentPage(page);
};
```

#### React.FC
```typescript
// ❌ TypeScript
export const Component: React.FC<Props> = ({ prop1, prop2 }) => {
  return <div>...</div>;
};
```

```javascript
// ✅ JavaScript
export function Component({ prop1, prop2 }) {
  return <div>...</div>;
}
```

### 3. JSDoc комментарии вместо типов

Используем JSDoc для документирования типов параметров:

```javascript
/**
 * Функция навигации между страницами
 * @param {string} page - название страницы ('home' или 'catalog')
 * @returns {void}
 */
const handleNavigate = (page) => {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
```

```javascript
/**
 * Компонент карточки квартиры
 * @param {Object} props - пропсы компонента
 * @param {number} props.id - ID квартиры
 * @param {string} props.image - URL изображения
 * @param {string} props.title - Название квартиры
 * @param {number} props.price - Цена за сутки
 * @param {Function} props.onClick - Обработчик клика
 * @returns {JSX.Element}
 */
export function ApartmentCard({ id, image, title, price, onClick }) {
  // ...
}
```

---

## Конвертированные файлы

### Основные файлы
- ✅ `/App.jsx` - главный компонент приложения
- ✅ `/data/apartments.js` - данные квартир

### Компоненты
- ✅ `/components/Header.jsx` - шапка сайта
- ✅ `/components/Footer.jsx` - подвал сайта  
- ✅ `/components/HeroSection.jsx` - главная секция
- ✅ `/components/SearchBar.jsx` - поиск квартир
- ✅ `/components/ApartmentCard.jsx` - карточка квартиры
- ✅ `/components/ApartmentModal.jsx` - модальное окно квартиры
- ✅ `/components/AdvancedFilters.jsx` - расширенные фильтры
- ✅ `/components/FilterSection.jsx` - секция фильтров
- ✅ `/components/MapView.jsx` - карта квартир
- ✅ `/components/FeaturesSection.jsx` - секция преимуществ
- ✅ `/components/HowItWorksSection.jsx` - как это работает
- ✅ `/components/ReviewsSection.jsx` - отзывы
- ✅ `/components/NNSection.jsx` - о Нижнем Новгороде

### Страницы
- ✅ `/pages/NewHomePage.jsx` - главная страница
- ✅ `/pages/NewCatalogPage.jsx` - каталог квартир

### UI Компоненты
- ✅ `/components/ui/button.jsx` - кнопка
- ✅ `/components/ui/input.jsx` - поле ввода
- ✅ `/components/ui/badge.jsx` - бейдж
- ✅ `/components/ui/card.jsx` - карточка
- ✅ `/components/ui/dialog.jsx` - модальное окно
- ✅ `/components/ui/slider.jsx` - ползунок
- ✅ `/components/ui/checkbox.jsx` - чекбокс
- ✅ `/components/ui/sonner.jsx` - тосты
- ✅ `/components/ui/utils.js` - утилиты
- ✅ `/components/figma/ImageWithFallback.jsx` - компонент изображения

---

## Импорты

### Изменение расширений в импортах

TypeScript позволяет импортировать без расширения:
```typescript
// ❌ TypeScript
import { Header } from "./components/Header";
import { allApartments } from "./data/apartments";
```

JavaScript требует явного указания расширения:
```javascript
// ✅ JavaScript
import { Header } from "./components/Header.jsx";
import { allApartments } from "./data/apartments.js";
```

**ВАЖНО:** В React/Vite обычно можно не указывать расширение, оно определится автоматически:
```javascript
// ✅ Тоже работает
import { Header } from "./components/Header";
import { allApartments } from "./data/apartments";
```

### UI компоненты
```javascript
// Button, Input, Badge и т.д.
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
```

### Данные
```javascript
import { allApartments, featuredApartments } from "./data/apartments";
```

---

## Обработка событий

### onClick с параметрами
```javascript
// Передача ID в обработчик
onClick={() => handleClick(apartment.id)}

// Inline функция с несколькими действиями
onClick={() => {
  setSelectedApartment(apartment);
  setIsModalOpen(true);
}}
```

### onChange для форм
```javascript
// Input
onChange={(e) => setSearchTerm(e.target.value)}

// Checkbox
onCheckedChange={(checked) => {
  if (checked) {
    setSelectedAmenities([...selectedAmenities, amenity]);
  } else {
    setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
  }
}}

// Slider
onValueChange={(value) => setPriceRange(value)}
```

---

## Работа с массивами

### Filter
```javascript
// Фильтрация квартир по бейджу
const featuredApartments = allApartments.filter(apt => 
  apt.badge && (apt.badge === "Популярное" || apt.badge === "Премиум")
);
```

### Map для рендера списков
```javascript
// Рендер списка квартир
{apartments.map((apartment) => (
  <ApartmentCard
    key={apartment.id}  // ВАЖНО: всегда указывать key
    {...apartment}
    onClick={() => handleCardClick(apartment)}
  />
))}
```

### Spread operator
```javascript
// Копирование и изменение массива
setSelectedAmenities([...selectedAmenities, newAmenity]);

// Удаление из массива
setSelectedAmenities(selectedAmenities.filter(a => a !== amenityToRemove));

// Spread пропсов
<ApartmentCard {...apartment} onClick={handleClick} />
```

---

## Условный рендеринг

### Тернарный оператор
```javascript
{currentPage === 'home' ? <HomePage /> : <CatalogPage />}
```

### Логическое И (&&)
```javascript
{mobileMenuOpen && (
  <div className="mobile-menu">
    ...
  </div>
)}

{apartment.badge && (
  <Badge>{apartment.badge}</Badge>
)}
```

### Условные классы
```javascript
className={`base-class ${
  isActive ? 'active-class' : 'inactive-class'
}`}

// С несколькими условиями
className={cn(
  "base-class",
  isActive && "active-class",
  isPremium && "premium-class",
  className
)}
```

---

## Hooks

### useState
```javascript
// Простое состояние
const [isOpen, setIsOpen] = useState(false);

// Массив
const [apartments, setApartments] = useState([]);

// Объект
const [filters, setFilters] = useState({
  priceRange: [1000, 10000],
  rooms: [],
  amenities: []
});

// Null для опционального значения
const [selectedApartment, setSelectedApartment] = useState(null);
```

### useEffect
```javascript
// При монтировании
useEffect(() => {
  console.log('Component mounted');
}, []);

// При изменении зависимостей
useEffect(() => {
  console.log('Current page changed:', currentPage);
}, [currentPage]);

// С cleanup функцией
useEffect(() => {
  const handleResize = () => {
    console.log('Window resized');
  };
  
  window.addEventListener('resize', handleResize);
  
  // Cleanup
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
```

### useMemo
```javascript
// Мемоизация вычислений
const filteredApartments = useMemo(() => {
  return apartments.filter(apt => 
    apt.price >= priceRange[0] && apt.price <= priceRange[1]
  );
}, [apartments, priceRange]);
```

---

## PropTypes (опционально)

Если хотите runtime проверку типов, используйте PropTypes:

```bash
npm install prop-types
```

```javascript
import PropTypes from 'prop-types';

function ApartmentCard({ id, title, price, onClick }) {
  return <div>...</div>;
}

ApartmentCard.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  onClick: PropTypes.func,
};

ApartmentCard.defaultProps = {
  onClick: () => {},
};

export default ApartmentCard;
```

---

## Отличия от TypeScript

### Преимущества JavaScript
✅ Меньше boilerplate кода  
✅ Быстрее писать (не нужно думать о типах)  
✅ Проще для начинающих  
✅ Меньше проблем с настройкой окружения  

### Недостатки JavaScript
❌ Нет автодополнения на основе типов  
❌ Ошибки только в runtime, а не на этапе компиляции  
❌ Нужно больше тестов для уверенности в коде  
❌ Рефакторинг сложнее (нет гарантий типов)  

### Когда использовать что
- **JavaScript**: прототипы, небольшие проекты, обучение
- **TypeScript**: большие проекты, команды, критичный код

---

## Проверка кода

### ESLint для JavaScript
```bash
npm install eslint eslint-plugin-react --save-dev
```

`.eslintrc.json`:
```json
{
  "extends": ["eslint:recommended", "plugin:react/recommended"],
  "parserOptions": {
    "ecmaVersion": 2021,
    "sourceType": "module",
    "ecmaFeatures": {
      "jsx": true
    }
  },
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "rules": {
    "react/prop-types": "warn",
    "no-unused-vars": "warn"
  }
}
```

---

## Миграция существующих компонентов

### Шаги конвертации

1. **Переименовать файл**
   ```bash
   mv Component.tsx Component.jsx
   ```

2. **Удалить импорты типов**
   ```typescript
   // Удалить
   import type { FC } from 'react';
   import { type SomeType } from './types';
   ```

3. **Удалить интерфейсы и типы**
   ```typescript
   // Удалить
   interface Props {
     name: string;
   }
   ```

4. **Убрать типизацию из компонента**
   ```typescript
   // Было
   const Component: FC<Props> = ({ name }) => {
   
   // Стало
   function Component({ name }) {
   ```

5. **Убрать типы из хуков**
   ```typescript
   // Было
   const [value, setValue] = useState<string>('');
   
   // Стало
   const [value, setValue] = useState('');
   ```

6. **Добавить JSDoc комментарии**
   ```javascript
   /**
    * Компонент карточки
    * @param {Object} props
    * @param {string} props.name - Имя
    */
   ```

7. **Обновить импорты**
   ```javascript
   // Проверить что импорты работают
   import { Something } from './somewhere';
   ```

---

## Полезные ссылки

- **React Docs (JavaScript)**: https://react.dev/learn
- **JSDoc**: https://jsdoc.app/
- **PropTypes**: https://github.com/facebook/prop-types
- **ESLint**: https://eslint.org/

---

## Заключение

Все компоненты успешно конвертированы в JavaScript. Сайт работает идентично версии на TypeScript, но теперь код проще для понимания и не требует знания TypeScript.

Все комментарии в коде на русском языке детально объясняют:
- Что делает каждая функция
- Где используется компонент
- Какие параметры принимает
- Какой результат возвращает
