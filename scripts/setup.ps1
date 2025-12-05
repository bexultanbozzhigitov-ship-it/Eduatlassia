# DataHub ВУЗ-ов РК - Setup Script (Windows PowerShell)
# Автоматическая настройка проекта

Write-Host "🚀 Настройка DataHub ВУЗ-ов РК..." -ForegroundColor Green

# Check if .env exists
if (-not (Test-Path .env)) {
    Write-Host "📝 Создание .env файла..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "⚠️  Пожалуйста, отредактируйте .env и добавьте ваш OPENAI_API_KEY" -ForegroundColor Yellow
    Write-Host "   Нажмите Enter для продолжения..." -ForegroundColor Yellow
    Read-Host
}

# Start Docker Compose
Write-Host "🐳 Запуск Docker контейнеров..." -ForegroundColor Green
docker-compose up -d

# Wait for services to be ready
Write-Host "⏳ Ожидание запуска сервисов..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Load seed data
Write-Host "📊 Загрузка тестовых данных..." -ForegroundColor Green
docker-compose exec -T backend python -m app.seed_data

# Initialize AI vector store
Write-Host "🤖 Инициализация AI векторного хранилища..." -ForegroundColor Green
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/api/ai/load-data"

Write-Host ""
Write-Host "✅ Настройка завершена!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Приложение доступно по адресам:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend API: http://localhost:8000" -ForegroundColor White
Write-Host "   API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "📖 Для остановки: docker-compose down" -ForegroundColor Yellow
Write-Host "📖 Для просмотра логов: docker-compose logs -f" -ForegroundColor Yellow


