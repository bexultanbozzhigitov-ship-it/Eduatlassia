#!/bin/bash

# DataHub ВУЗ-ов РК - Setup Script
# Автоматическая настройка проекта

set -e

echo "🚀 Настройка DataHub ВУЗ-ов РК..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Создание .env файла..."
    cp .env.example .env
    echo "⚠️  Пожалуйста, отредактируйте .env и добавьте ваш OPENAI_API_KEY"
    echo "   Нажмите Enter для продолжения..."
    read
fi

# Start Docker Compose
echo "🐳 Запуск Docker контейнеров..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Ожидание запуска сервисов..."
sleep 10

# Load seed data
echo "📊 Загрузка тестовых данных..."
docker-compose exec -T backend python -m app.seed_data

# Initialize AI vector store
echo "🤖 Инициализация AI векторного хранилища..."
curl -X POST http://localhost:8000/api/ai/load-data

echo ""
echo "✅ Настройка завершена!"
echo ""
echo "🌐 Приложение доступно по адресам:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "📖 Для остановки: docker-compose down"
echo "📖 Для просмотра логов: docker-compose logs -f"


