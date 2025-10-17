#!/bin/bash

# Скрипт для быстрого запуска игры "Дурак"

echo "🎮 Запуск игры 'Дурак' для Telegram Mini Apps"
echo "=============================================="

# Проверяем наличие Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не найден. Пожалуйста, установите Node.js с https://nodejs.org/"
    exit 1
fi

# Проверяем версию Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "❌ Требуется Node.js версии 14 или выше. Текущая версия: $(node -v)"
    exit 1
fi

echo "✅ Node.js найден: $(node -v)"

# Проверяем наличие npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не найден"
    exit 1
fi

echo "✅ npm найден: $(npm -v)"

# Устанавливаем зависимости, если нужно
if [ ! -d "node_modules" ]; then
    echo "📦 Установка зависимостей..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Ошибка при установке зависимостей"
        exit 1
    fi
    echo "✅ Зависимости установлены"
else
    echo "✅ Зависимости уже установлены"
fi

# Спрашиваем режим запуска
echo ""
echo "Выберите режим запуска:"
echo "1) Режим разработки (dev)"
echo "2) Сборка проекта (build)"
echo "3) Запуск собранного проекта (start)"
echo "4) Полная сборка и запуск"
echo ""
read -p "Введите номер (1-4): " choice

case $choice in
    1)
        echo "🚀 Запуск в режиме разработки..."
        npm run dev
        ;;
    2)
        echo "🔨 Сборка проекта..."
        npm run build
        if [ $? -eq 0 ]; then
            echo "✅ Проект успешно собран в папке 'release/'"
        else
            echo "❌ Ошибка при сборке проекта"
        fi
        ;;
    3)
        echo "▶️ Запуск собранного проекта..."
        npm run start
        ;;
    4)
        echo "🔨 Сборка проекта..."
        npm run build
        if [ $? -eq 0 ]; then
            echo "✅ Проект успешно собран"
            echo "▶️ Запуск проекта..."
            npm run start
        else
            echo "❌ Ошибка при сборке проекта"
        fi
        ;;
    *)
        echo "❌ Неверный выбор"
        exit 1
        ;;
esac

echo ""
echo "🎉 Готово! Игра 'Дурак' запущена"
echo ""
echo "📖 Для интеграции с Telegram Mini Apps:"
echo "   1. Создайте бота через @BotFather"
echo "   2. Настройте Web App URL"
echo "   3. Следуйте инструкциям в DEPLOYMENT.md"
echo ""
echo "🔗 Полезные ссылки:"
echo "   - Документация LayaAir: https://layaair.com/"
echo "   - Telegram Bot API: https://core.telegram.org/bots/api"
echo "   - Telegram Web Apps: https://core.telegram.org/bots/webapps"
