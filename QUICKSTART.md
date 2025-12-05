# ⚡ Быстрый старт DataHub ВУЗ-ов РК

Запустите проект за 5 минут!

## Предварительные требования

✅ Установите Docker и Docker Compose
- [Docker Desktop для Windows/Mac](https://www.docker.com/products/docker-desktop)
- [Docker Engine для Linux](https://docs.docker.com/engine/install/)

## Шаг 1: Клонируйте репозиторий

```bash
git clone https://github.com/your-repo/datahub-rk.git
cd datahub-rk
```

## Шаг 2: Настройте переменные окружения

### Windows (PowerShell):
```powershell
Copy-Item .env.example .env
notepad .env
```

### macOS/Linux:
```bash
cp .env.example .env
nano .env
```

### Минимальная конфигурация:

```env
# Обязательно настроить:
OPENAI_API_KEY=your_openai_api_key_here

# Остальное можно оставить как есть для разработки
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/datahub_db
SECRET_KEY=your-secret-key-change-in-production
```

**Где взять OpenAI API Key?**
1. Зарегистрируйтесь на https://platform.openai.com/
2. Перейдите в API Keys
3. Создайте новый ключ
4. Вставьте в `.env`

**Или используйте без OpenAI** (ограниченная функциональность AI):
```env
OPENAI_API_KEY=
```

## Шаг 3: Запустите проект

### Windows:
```powershell
.\scripts\setup.ps1
```

### macOS/Linux:
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### Или вручную:
```bash
# Запуск контейнеров
docker-compose up -d

# Подождите 10 секунд для инициализации БД
# Затем загрузите тестовые данные
docker-compose exec backend python -m app.seed_data

# Инициализируйте AI (если настроен OpenAI)
curl -X POST http://localhost:8000/api/ai/load-data
```

## Шаг 4: Откройте приложение

🌐 **Frontend**: http://localhost:3000
🔧 **Backend API**: http://localhost:8000
📚 **API Docs**: http://localhost:8000/docs

## Что дальше?

### Изучите функции:

1. **Главная страница** (http://localhost:3000)
   - Обзор всех 6 функций
   - Статистика проекта

2. **Университеты** (http://localhost:3000/universities)
   - Список университетов
   - Фильтр по городу
   - Детальная информация

3. **Программы** (http://localhost:3000/programs)
   - Каталог программ
   - Поиск по названию
   - Фильтр по степени

4. **AI-Ассистент** (http://localhost:3000/ai-assistant)
   - Задайте вопрос о университетах
   - Получите рекомендации
   - Интерактивный чат

5. **Сравнение** (http://localhost:3000/comparison)
   - Выберите до 5 университетов
   - Сравните характеристики
   - Визуализация данных

6. **3D-Туры** (http://localhost:3000/tours)
   - Виртуальные экскурсии
   - 360° панорамы

### API тестирование:

Откройте Swagger UI: http://localhost:8000/docs

Попробуйте endpoints:
```bash
# Получить список университетов
curl http://localhost:8000/api/universities

# Чат с AI
curl -X POST http://localhost:8000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Какие университеты есть в Астане?"}'

# Сравнить университеты
curl -X POST http://localhost:8000/api/comparison/universities \
  -H "Content-Type: application/json" \
  -d '[1, 2, 3]'
```

## Остановка проекта

```bash
docker-compose down
```

## Очистка данных

```bash
# Остановить и удалить все контейнеры и volumes
docker-compose down -v

# Удалить все данные
rm -rf chroma_db/
```

## Решение проблем

### Порты заняты

Если порты 3000, 8000 или 5432 уже используются:

1. Измените порты в `docker-compose.yml`:
```yaml
services:
  backend:
    ports:
      - "8001:8000"  # Было 8000:8000
  frontend:
    ports:
      - "3001:3000"  # Было 3000:3000
```

2. Обновите `.env`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8001
```

### Docker не запускается

**Windows:**
- Убедитесь, что Docker Desktop запущен
- Проверьте WSL 2 (Settings → General → Use WSL 2)

**Mac:**
- Проверьте, что Docker Desktop запущен
- Может потребоваться больше памяти (Settings → Resources)

**Linux:**
- Проверьте службу: `sudo systemctl status docker`
- Запустите: `sudo systemctl start docker`

### База данных не инициализируется

```bash
# Пересоздайте базу данных
docker-compose down -v
docker-compose up -d postgres
sleep 5
docker-compose up -d backend frontend
```

### AI не работает

1. Проверьте, что OPENAI_API_KEY настроен:
```bash
docker-compose exec backend python -c "from app.core.config import settings; print(settings.OPENAI_API_KEY[:10])"
```

2. Проверьте статус AI:
```bash
curl http://localhost:8000/api/ai/status
```

3. Перезагрузите данные:
```bash
curl -X POST http://localhost:8000/api/ai/load-data
```

## Разработка

### Редактирование кода

Код автоматически перезагружается при изменениях:

**Backend:**
```bash
# Редактируйте файлы в backend/
# FastAPI автоматически перезагрузится
```

**Frontend:**
```bash
# Редактируйте файлы в frontend/
# Next.js автоматически пересоберется
```

### Просмотр логов

```bash
# Все сервисы
docker-compose logs -f

# Только backend
docker-compose logs -f backend

# Только frontend
docker-compose logs -f frontend
```

### Доступ к контейнеру

```bash
# Backend shell
docker-compose exec backend bash

# Frontend shell
docker-compose exec frontend sh

# PostgreSQL
docker-compose exec postgres psql -U postgres datahub_db
```

## Следующие шаги

📖 **Полная документация**: См. [SETUP.md](SETUP.md)
🚀 **Развертывание**: См. [DEPLOYMENT.md](DEPLOYMENT.md)
🔌 **API**: См. [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
🤝 **Вклад**: См. [CONTRIBUTING.md](CONTRIBUTING.md)

## Нужна помощь?

- 📧 Email: support@datahub.kz
- 💬 Telegram: @datahub_support
- 🐛 Issues: https://github.com/your-repo/issues

---

**Приятного использования! 🎉**


