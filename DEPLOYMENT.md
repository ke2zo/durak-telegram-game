# Инструкции по развертыванию игры "Дурак" в Telegram Mini Apps

## Пошаговое руководство

### 1. Подготовка Telegram бота

1. **Создайте бота через @BotFather:**
   - Отправьте команду `/newbot`
   - Введите имя бота (например: "Дурак - Карточная игра")
   - Введите username бота (например: `durak_card_game_bot`)
   - Сохраните полученный токен бота

2. **Настройте Web App:**
   - Отправьте команду `/newapp`
   - Выберите вашего бота
   - Введите название приложения: "Дурак"
   - Загрузите иконку приложения (512x512px)
   - Введите описание: "Классическая карточная игра Дурак с AI ботами"
   - Укажите URL вашего приложения (будет настроен позже)

### 2. Развертывание приложения

#### Вариант A: GitHub Pages (бесплатно)

1. **Создайте репозиторий на GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/durak-telegram-game.git
   git push -u origin main
   ```

2. **Настройте GitHub Pages:**
   - Перейдите в Settings → Pages
   - Выберите Source: Deploy from a branch
   - Выберите Branch: main
   - Нажмите Save

3. **Получите URL:**
   - Ваше приложение будет доступно по адресу: `https://yourusername.github.io/durak-telegram-game`

#### Вариант B: Netlify (рекомендуется)

1. **Подготовьте проект:**
   ```bash
   npm run build
   ```

2. **Загрузите на Netlify:**
   - Перейдите на [netlify.com](https://netlify.com)
   - Зарегистрируйтесь или войдите
   - Перетащите папку `release/` в область загрузки
   - Получите URL вида: `https://random-name.netlify.app`

#### Вариант C: Vercel

1. **Установите Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Разверните проект:**
   ```bash
   npm run build
   vercel --prod
   ```

### 3. Настройка Telegram бота

1. **Обновите Web App URL:**
   - Отправьте команду `/myapps` боту @BotFather
   - Выберите ваше приложение
   - Выберите "Edit App"
   - Обновите Web App URL на полученный ранее адрес

2. **Настройте команды бота:**
   ```
   /setcommands
   start - Начать игру в дурака
   help - Помощь по игре
   rules - Правила игры
   ```

### 4. Тестирование

1. **Откройте бота в Telegram:**
   - Найдите вашего бота по username
   - Отправьте команду `/start`
   - Нажмите на кнопку "Open App"

2. **Проверьте функциональность:**
   - Игра должна загрузиться
   - Проверьте взаимодействие с картами
   - Протестируйте игру с AI ботами

### 5. Дополнительные настройки

#### Настройка домена (опционально)

Если у вас есть собственный домен:

1. **Настройте DNS:**
   ```
   CNAME your-domain.com → your-netlify-app.netlify.app
   ```

2. **Обновите URL в Telegram:**
   - Используйте ваш домен вместо Netlify URL

#### Настройка HTTPS

Все рекомендуемые платформы автоматически предоставляют HTTPS сертификаты.

### 6. Мониторинг и аналитика

#### Telegram Analytics

1. **Включите аналитику:**
   - В настройках бота включите "Analytics"
   - Отслеживайте количество пользователей и сессий

#### Внешняя аналитика (опционально)

Добавьте Google Analytics или Яндекс.Метрику:

```javascript
// В index.html добавьте:
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 7. Обновления и поддержка

#### Обновление приложения

1. **Внесите изменения в код**
2. **Пересоберите проект:**
   ```bash
   npm run build
   ```
3. **Обновите файлы на хостинге**

#### Мониторинг ошибок

Добавьте Sentry для отслеживания ошибок:

```bash
npm install @sentry/browser
```

```javascript
import * as Sentry from "@sentry/browser";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
});
```

### 8. Полезные команды

```bash
# Разработка
npm run dev          # Запуск в режиме разработки
npm run build        # Сборка для продакшена
npm run start        # Запуск собранного проекта

# Git
git add .            # Добавить все изменения
git commit -m "..."  # Создать коммит
git push             # Отправить изменения

# Развертывание
npm run build && vercel --prod  # Сборка и развертывание на Vercel
```

### 9. Решение проблем

#### Приложение не загружается

1. Проверьте URL в настройках бота
2. Убедитесь, что сайт доступен по HTTPS
3. Проверьте консоль браузера на ошибки

#### Ошибки в игре

1. Проверьте логи в консоли браузера
2. Убедитесь, что все ресурсы загружаются
3. Проверьте совместимость с Telegram Web App API

#### Проблемы с производительностью

1. Оптимизируйте изображения
2. Используйте сжатие ресурсов
3. Проверьте размер бандла

### 10. Контакты и поддержка

- **Документация LayaAir:** https://layaair.com/
- **Telegram Bot API:** https://core.telegram.org/bots/api
- **Telegram Web Apps:** https://core.telegram.org/bots/webapps

---

**Удачи с развертыванием! 🚀**
