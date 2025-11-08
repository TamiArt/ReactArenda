# Инструкция по конвертации TypeScript → JavaScript

## ✅ Уже конвертированные файлы

### Основные
- ✅ `/App.jsx` - главный компонент
- ✅ `/data/apartments.js` - данные квартир

### Компоненты
- ✅ `/components/Header.jsx` - шапка сайта
- ✅ `/components/Footer.jsx` - подвал сайта

## 📋 Файлы, которые нужно конвертировать

### Компоненты (приоритет 1)
- [ ] `/components/HeroSection.jsx`
- [ ] `/components/SearchBar.jsx`
- [ ] `/components/ApartmentCard.jsx`
- [ ] `/components/ApartmentModal.jsx`
- [ ] `/components/AdvancedFilters.jsx`
- [ ] `/components/FilterSection.jsx`
- [ ] `/components/MapView.jsx`
- [ ] `/components/FeaturesSection.jsx`
- [ ] `/components/HowItWorksSection.jsx`
- [ ] `/components/ReviewsSection.jsx`
- [ ] `/components/NNSection.jsx`

### Страницы (приоритет 1)
- [ ] `/pages/NewHomePage.jsx`
- [ ] `/pages/NewCatalogPage.jsx`

### UI Компоненты (приоритет 2)
- [ ] `/components/ui/button.jsx`
- [ ] `/components/ui/input.jsx`
- [ ] `/components/ui/badge.jsx`
- [ ] `/components/ui/card.jsx`
- [ ] `/components/ui/dialog.jsx`
- [ ] `/components/ui/slider.jsx`
- [ ] `/components/ui/checkbox.jsx`
- [ ] `/components/ui/sonner.jsx`
- [ ] `/components/ui/utils.js`

### Вспомогательные (приоритет 3)
- [ ] `/components/figma/ImageWithFallback.jsx`
- [ ] Остальные UI компоненты (если используются)

---

## 🔧 Пошаговая инструкция конвертации

### Шаг 1: Подготовка

```bash
# Создайте копию файла TypeScript перед конвертацией
cp components/Component.tsx components/Component.tsx.backup
```

### Шаг 2: Переименование

```bash
# Переименуйте файл
mv components/Component.tsx components/Component.jsx
```

### Шаг 3: Удаление TypeScript синтаксиса

Откройте файл и выполните следующие изменения:

#### 3.1 Удалите импорты типов

```typescript
// ❌ Удалить
import type { FC, ReactNode } from 'react';
import { type SomeType } from './types';
```

#### 3.2 Удалите интерфейсы

```typescript
// ❌ Удалить весь блок
interface ComponentProps {
  title: string;
  onClick: () => void;
}
```

#### 3.3 Уберите типизацию из функций

```typescript
// ❌ Было
export const Component: FC<ComponentProps> = ({ title, onClick }) => {
  return <div>...</div>;
};

// ✅ Стало
export function Component({ title, onClick }) {
  return <div>...</div>;
}
```

#### 3.4 Уберите типы из хуков

```typescript
// ❌ Было
const [value, setValue] = useState<string>('');
const [items, setItems] = useState<Item[]>([]);

// ✅ Стало
const [value, setValue] = useState('');
const [items, setItems] = useState([]);
```

#### 3.5 Уберите типизацию параметров

```typescript
// ❌ Было
const handleClick = (id: number): void => {
  console.log(id);
};

// ✅ Стало
const handleClick = (id) => {
  console.log(id);
};
```

#### 3.6 Уберите as и type assertions

```typescript
// ❌ Было
const element = document.getElementById('id') as HTMLDivElement;
const data = response as User[];

// ✅ Стало
const element = document.getElementById('id');
const data = response;
```

### Шаг 4: Добавление JSDoc комментариев

Добавьте JSDoc комментарии для документирования:

```javascript
/**
 * Компонент карточки квартиры
 * 
 * Отображает информацию о квартире: фото, название, цену, рейтинг.
 * При клике открывает модальное окно с подробной информацией.
 * 
 * @param {Object} props - пропсы компонента
 * @param {number} props.id - ID квартиры
 * @param {string} props.image - URL главного изображения
 * @param {string} props.title - Название квартиры
 * @param {string} props.location - Район расположения
 * @param {number} props.price - Цена за сутки в рублях
 * @param {number} props.rating - Рейтинг от 0 до 5
 * @param {number} props.reviews - Количество отзывов
 * @param {number} props.guests - Макс. количество гостей
 * @param {number} props.rooms - Количество комнат
 * @param {string} [props.badge] - Опциональный бейдж
 * @param {Function} props.onClick - Обработчик клика по карточке
 * @returns {JSX.Element} Карточка квартиры
 */
export function ApartmentCard({ 
  id, 
  image, 
  title, 
  location, 
  price, 
  rating, 
  reviews, 
  guests, 
  rooms, 
  badge, 
  onClick 
}) {
  // Код компонента...
}
```

### Шаг 5: Добавление комментариев к коду

Добавьте подробные комментарии на русском языке:

```javascript
export function Component({ data }) {
  // Состояние для хранения выбранного элемента
  const [selected, setSelected] = useState(null);

  /**
   * Обработчик клика по элементу
   * Устанавливает выбранный элемент и показывает модальное окно
   * @param {Object} item - выбранный элемент
   */
  const handleClick = (item) => {
    setSelected(item);
    setModalOpen(true);
  };

  // Фильтруем данные по поисковому запросу
  const filteredData = useMemo(() => {
    return data.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  return (
    <div>
      {/* Заголовок секции */}
      <h2>{title}</h2>
      
      {/* Сетка элементов */}
      <div className="grid grid-cols-3 gap-4">
        {filteredData.map((item) => (
          <Card 
            key={item.id}  // Уникальный ключ для React
            onClick={() => handleClick(item)}
          >
            {/* Содержимое карточки */}
          </Card>
        ))}
      </div>
    </div>
  );
}
```

### Шаг 6: Обновление импортов

Убедитесь, что все импорты указывают на правильные файлы:

```javascript
// Если импортируете конвертированные компоненты
import { Header } from "./components/Header";      // будет искать .jsx автоматически
import { allApartments } from "./data/apartments"; // будет искать .js автоматически

// UI компоненты
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
```

### Шаг 7: Проверка

1. **Синтаксис**: Убедитесь, что нет TypeScript синтаксиса
2. **Импорты**: Все импорты работают
3. **Функциональность**: Компонент работает как раньше
4. **Комментарии**: Все функции и важные блоки закомментированы

---

## 📝 Шаблон конвертированного компонента

```javascript
/**
 * Компонент [ИМЯ КОМПОНЕНТА]
 * 
 * Описание:
 * [Краткое описание того, что делает компонент]
 * 
 * Расположение: [Где используется на сайте]
 * 
 * Особенности:
 * - [Особенность 1]
 * - [Особенность 2]
 * 
 * @param {Object} props - пропсы компонента
 * @param {тип} props.propName - описание пропса
 * @returns {JSX.Element} [Что возвращает]
 */

import { useState, useEffect } from "react";
import { SomeComponent } from "./SomeComponent";

/**
 * Вспомогательная функция или константа
 * @param {тип} param - описание параметра
 * @returns {тип} описание возвращаемого значения
 */
const helperFunction = (param) => {
  // Код...
};

/**
 * Основной компонент
 */
export function ComponentName({ prop1, prop2, prop3 }) {
  // СОСТОЯНИЯ
  // Описание состояния
  const [state, setState] = useState(initialValue);

  // ЭФФЕКТЫ
  // Описание эффекта
  useEffect(() => {
    // Код эффекта
  }, [dependencies]);

  // ОБРАБОТЧИКИ
  /**
   * Описание обработчика
   * @param {тип} param - описание параметра
   */
  const handleSomething = (param) => {
    // Код обработчика
  };

  // ВЫЧИСЛЯЕМЫЕ ЗНАЧЕНИЯ
  // Описание вычисления
  const computedValue = useMemo(() => {
    // Код вычисления
    return result;
  }, [dependencies]);

  return (
    <div>
      {/* Комментарий к JSX блоку */}
      <ComponentStructure />
    </div>
  );
}
```

---

## ⚡ Автоматизация (опционально)

### Скрипт для массовой конвертации

Создайте файл `convert.sh`:

```bash
#!/bin/bash

# Массовое переименование .tsx в .jsx
find components -name "*.tsx" -type f | while read file; do
  newfile="${file%.tsx}.jsx"
  mv "$file" "$newfile"
  echo "Converted: $file → $newfile"
done

find pages -name "*.tsx" -type f | while read file; do
  newfile="${file%.tsx}.jsx"
  mv "$file" "$newfile"
  echo "Converted: $file → $newfile"
done

find data -name "*.ts" -type f | while read file; do
  newfile="${file%.ts}.js"
  mv "$file" "$newfile"
  echo "Converted: $file → $newfile"
done

echo "✅ Renaming complete!"
echo "⚠️  Don't forget to manually remove TypeScript syntax from files!"
```

Запуск:
```bash
chmod +x convert.sh
./convert.sh
```

**⚠️ ВНИМАНИЕ:** Этот скрипт только переименовывает файлы. TypeScript синтаксис нужно удалять вручную!

---

## 🔍 Частые ошибки и как их исправить

### Ошибка 1: Интерфейс не удален

```typescript
// ❌ Ошибка
interface Props {
  name: string;
}

// ✅ Исправление
// Удалить весь блок interface
```

### Ошибка 2: Типизация в useState

```typescript
// ❌ Ошибка
const [value, setValue] = useState<string>('');

// ✅ Исправление
const [value, setValue] = useState('');
```

### Ошибка 3: Типы в импортах

```typescript
// ❌ Ошибка
import { type User } from './types';
import type { Config } from './config';

// ✅ Исправление
// Удалить эти импорты или импортировать значения (не типы)
```

### Ошибка 4: Generic типы

```typescript
// ❌ Ошибка
const items = new Array<Item>();
const map = new Map<string, number>();

// ✅ Исправление
const items = new Array();
const map = new Map();
// или
const items = [];
const map = new Map();
```

### Ошибка 5: as assertions

```typescript
// ❌ Ошибка
const element = document.getElementById('id') as HTMLDivElement;

// ✅ Исправление
const element = document.getElementById('id');
```

---

## 📚 Примеры конвертации

### Пример 1: Простой компонент

**Было (TypeScript):**
```typescript
import { FC } from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export const CustomButton: FC<ButtonProps> = ({ label, onClick, variant = 'primary' }) => {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
};
```

**Стало (JavaScript):**
```javascript
/**
 * Кнопка с настраиваемым стилем
 * @param {Object} props
 * @param {string} props.label - Текст кнопки
 * @param {Function} props.onClick - Обработчик клика
 * @param {string} [props.variant='primary'] - Вариант стиля
 * @returns {JSX.Element}
 */
export function CustomButton({ label, onClick, variant = 'primary' }) {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
}
```

### Пример 2: Компонент с состоянием

**Было (TypeScript):**
```typescript
import { useState, FC } from 'react';

interface CounterProps {
  initialValue?: number;
}

export const Counter: FC<CounterProps> = ({ initialValue = 0 }) => {
  const [count, setCount] = useState<number>(initialValue);

  const increment = (): void => {
    setCount(prev => prev + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
    </div>
  );
};
```

**Стало (JavaScript):**
```javascript
import { useState } from 'react';

/**
 * Счетчик с кнопкой увеличения
 * @param {Object} props
 * @param {number} [props.initialValue=0] - Начальное значение
 * @returns {JSX.Element}
 */
export function Counter({ initialValue = 0 }) {
  // Состояние счетчика
  const [count, setCount] = useState(initialValue);

  /**
   * Увеличивает счетчик на 1
   */
  const increment = () => {
    setCount(prev => prev + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
    </div>
  );
}
```

---

## ✅ Чеклист для каждого файла

- [ ] Файл переименован (.tsx → .jsx, .ts → .js)
- [ ] Удалены все `interface` и `type` объявления
- [ ] Убрана типизация из функций
- [ ] Убраны типы из хуков (useState, useMemo и т.д.)
- [ ] Удалены импорты типов (`import type`, `import { type }`)
- [ ] Убраны `as` assertions
- [ ] Добавлены JSDoc комментарии к функциям
- [ ] Добавлены комментарии к важным блокам кода
- [ ] Проверены все импорты
- [ ] Компонент работает корректно
- [ ] Визуал не изменился

---

## 🎯 Рекомендуемый порядок конвертации

1. **Сначала данные**: `apartments.js` ✅ (готово)
2. **Затем основное**: `App.jsx` ✅ (готово)
3. **Базовые компоненты**: Header, Footer ✅ (готово)
4. **Страницы**: NewHomePage, NewCatalogPage
5. **Секции страниц**: HeroSection, SearchBar и т.д.
6. **UI компоненты**: button, input, card и т.д.
7. **Вспомогательные**: utils, helpers

---

## 💡 Полезные советы

1. **Делайте по одному файлу**: Не конвертируйте все сразу
2. **Тестируйте после каждого**: Убедитесь, что приложение работает
3. **Сохраняйте backup**: Держите копии .tsx файлов до полной уверенности
4. **Используйте Find & Replace**: Для быстрой замены повторяющихся паттернов
5. **Проверяйте импорты**: Автоматическое разрешение не всегда работает

---

## 🆘 Если что-то пошло не так

1. Восстановите из backup: `mv Component.tsx.backup Component.tsx`
2. Проверьте консоль браузера на ошибки
3. Убедитесь, что все импорты корректны
4. Проверьте, что не осталось TypeScript синтаксиса

---

## 📖 Дополнительные ресурсы

- [Руководство по конвертации](/TYPESCRIPT_TO_JAVASCRIPT_GUIDE.md)
- [Структура компонентов](/COMPONENTS_STRUCTURE.md)
- [Информация об изображениях](/IMAGES_INFO.md)
- [UI компоненты](/components/ui/README.md)
