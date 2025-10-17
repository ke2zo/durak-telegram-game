# Ресурсы для игры "Дурак"

## Необходимые изображения

Для полноценной работы игры потребуются следующие изображения:

### Карты (cards.png)
- Размер: 520x720 пикселей
- Формат: PNG с прозрачностью
- Содержит: Все 36 карт (6-Туз, 4 масти)
- Расположение: Карты расположены в сетке 9x4

### Фон игры (background.png)
- Размер: 750x1334 пикселей (iPhone размер)
- Формат: PNG или JPG
- Содержит: Зеленый фон с текстурой стола

### UI элементы (ui.png)
- Размер: 512x512 пикселей
- Формат: PNG с прозрачностью
- Содержит: Кнопки, иконки, рамки

## Создание ресурсов

### Автоматическое создание карт

Вы можете использовать следующий код для создания изображений карт:

```javascript
// Создание карт в Canvas
const canvas = document.createElement('canvas');
canvas.width = 520;
canvas.height = 720;
const ctx = canvas.getContext('2d');

const suits = ['♥', '♦', '♣', '♠'];
const ranks = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

let cardIndex = 0;
for (let suit = 0; suit < 4; suit++) {
    for (let rank = 0; rank < 9; rank++) {
        const x = rank * 58;
        const y = suit * 180;
        
        // Рисуем карту
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x, y, 56, 178);
        
        ctx.strokeStyle = '#000000';
        ctx.strokeRect(x, y, 56, 178);
        
        // Рисуем ранг
        ctx.fillStyle = (suit < 2) ? '#FF0000' : '#000000';
        ctx.font = '16px Arial';
        ctx.fillText(ranks[rank], x + 5, y + 20);
        
        // Рисуем масть
        ctx.font = '24px Arial';
        ctx.fillText(suits[suit], x + 20, y + 50);
        
        cardIndex++;
    }
}

// Сохраняем изображение
const link = document.createElement('a');
link.download = 'cards.png';
link.href = canvas.toDataURL();
link.click();
```

### Создание фона

```javascript
const canvas = document.createElement('canvas');
canvas.width = 750;
canvas.height = 1334;
const ctx = canvas.getContext('2d');

// Градиентный фон
const gradient = ctx.createLinearGradient(0, 0, 0, 1334);
gradient.addColorStop(0, '#2E7D32');
gradient.addColorStop(1, '#1B5E20');

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 750, 1334);

// Текстура стола
ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
for (let i = 0; i < 100; i++) {
    const x = Math.random() * 750;
    const y = Math.random() * 1334;
    const size = Math.random() * 3;
    ctx.fillRect(x, y, size, size);
}

const link = document.createElement('a');
link.download = 'background.png';
link.href = canvas.toDataURL();
link.click();
```

## Альтернативные источники ресурсов

### Бесплатные ресурсы

1. **OpenGameArt.org** - Бесплатные игровые ресурсы
2. **Freepik** - Векторные изображения (с атрибуцией)
3. **Pixabay** - Бесплатные изображения
4. **Unsplash** - Фотографии высокого качества

### Платные ресурсы

1. **Shutterstock** - Профессиональные изображения
2. **Adobe Stock** - Качественные ресурсы
3. **GameDev Market** - Специализированные игровые ресурсы

## Рекомендации по дизайну

### Карты
- Используйте классический дизайн игральных карт
- Обеспечьте хорошую читаемость символов
- Добавьте тени для объема
- Размер символов должен быть достаточным для мобильных устройств

### Цветовая схема
- Основной фон: Зеленый (#2E7D32)
- Карты: Белый фон с черной рамкой
- Красные масти: #FF0000
- Черные масти: #000000
- Кнопки: Синий (#2481cc)

### Адаптивность
- Все изображения должны масштабироваться
- Минимальный размер символов: 16px
- Поддержка Retina дисплеев

## Оптимизация

### Сжатие изображений
```bash
# Используйте ImageOptim или аналогичные инструменты
npm install -g imagemin-cli
imagemin assets/images/*.png --out-dir=assets/images/optimized
```

### Форматы
- PNG для изображений с прозрачностью
- JPG для фотографий
- WebP для современной поддержки
- SVG для векторных элементов

## Замена ресурсов

После создания собственных ресурсов:

1. Замените файлы в папке `assets/images/`
2. Обновите пути в коде при необходимости
3. Протестируйте на различных устройствах
4. Проверьте производительность загрузки

---

**Примечание:** В текущей версии игры используются программно созданные карты и простой фон. Для продакшена рекомендуется заменить их на профессионально созданные ресурсы.
