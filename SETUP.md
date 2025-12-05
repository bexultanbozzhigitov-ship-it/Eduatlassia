# Инструкция по запуску DataHub ВУЗ-ов РК

## 📋 Требования

- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Docker и Docker Compose (опционально)

## 🚀 Быстрый старт с Docker

### 1. Настройка переменных окружения

Создайте файл `.env` в корневой директории:

```bash
cp .env.example .env
```

Отредактируйте `.env` и добавьте ваш OpenAI API ключ:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Запуск с Docker Compose

```bash
docker-compose up --build
```

Это запустит:
- PostgreSQL базу данных (порт 5432)
- Backend API (порт 8000)
- Frontend приложение (порт 3000)

### 3. Загрузка тестовых данных

Откройте новый терминал и выполните:

```bash
docker-compose exec backend python -m app.seed_data
```

### 4. Инициализация AI векторного хранилища

```bash
curl -X POST http://localhost:8000/api/ai/load-data
```

### 5. Откройте приложение

- Frontend: http://localhost:3000
- Backend API Docs: http://localhost:8000/docs

---

## 🔧 Ручной запуск (без Docker)

### Backend

#### 1. Установка зависимостей

```bash
cd backend
pip install -r requirements.txt
```

#### 2. Настройка PostgreSQL

Создайте базу данных:

```sql
CREATE DATABASE datahub_db;
```

Обновите `.env`:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/datahub_db
```

#### 3. Запуск backend

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### 4. Загрузка тестовых данных

```bash
python -m app.seed_data
```

#### 5. Инициализация AI

```bash
curl -X POST http://localhost:8000/api/ai/load-data
```

### Frontend

#### 1. Установка зависимостей

```bash
cd frontend
npm install
```

#### 2. Настройка переменных

Создайте `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### 3. Запуск frontend

```bash
npm run dev
```

Frontend будет доступен на http://localhost:3000

---

## 📚 API Документация

После запуска backend, документация доступна по адресам:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🎯 Основные функции

### 1. Об университете
- GET `/api/universities` - список всех университетов
- GET `/api/universities/{id}` - детали университета
- GET `/api/universities/{id}/stats` - статистика

### 2. Академические программы
- GET `/api/programs` - список программ
- GET `/api/programs/{id}` - детали программы
- GET `/api/programs/search/?query={query}` - поиск программ

### 3. Приём и поступление
- GET `/api/admissions` - информация о поступлении
- GET `/api/admissions/{id}/deadlines` - сроки
- GET `/api/admissions/{id}/financial` - финансовая информация

### 4. 3D-туры
- GET `/api/tours` - список туров
- GET `/api/tours/{id}` - детали тура

### 5. Международное сотрудничество
- GET `/api/international` - партнерства
- GET `/api/international/countries/list` - список стран

### 6. Сравнение
- POST `/api/comparison/universities` - сравнить университеты
- POST `/api/comparison/programs` - сравнить программы

### 7. AI-ассистент
- POST `/api/ai/chat` - чат с ассистентом
- POST `/api/ai/recommendations` - получить рекомендации
- GET `/api/ai/status` - статус AI

## 🔑 Настройка OpenAI API

### Вариант 1: OpenAI API

1. Получите API ключ на https://platform.openai.com/
2. Добавьте в `.env`:

```env
OPENAI_API_KEY=sk-...
AI_MODEL=gpt-3.5-turbo
EMBEDDING_MODEL=text-embedding-ada-002
```

### Вариант 2: Использование Ollama (локально, без OpenAI)

Для запуска без OpenAI API, используйте локальную модель через Ollama:

1. Установите Ollama: https://ollama.ai/
2. Загрузите модель:

```bash
ollama pull llama2
```

3. Модифицируйте `backend/app/ai/chat.py` для использования Ollama вместо OpenAI

## 🐛 Решение проблем

### Backend не запускается

- Проверьте, что PostgreSQL запущен
- Проверьте правильность DATABASE_URL
- Убедитесь, что все зависимости установлены

### Frontend не подключается к Backend

- Проверьте, что Backend запущен на порту 8000
- Убедитесь, что NEXT_PUBLIC_API_URL правильно настроен
- Проверьте CORS настройки в Backend

### AI не работает

- Убедитесь, что OPENAI_API_KEY настроен
- Проверьте баланс на OpenAI аккаунте
- Выполните загрузку данных: `POST /api/ai/load-data`

## 📦 Структура проекта

```
prototype/
├── backend/              # FastAPI backend
│   ├── app/
│   │   ├── api/         # API endpoints
│   │   ├── models/      # Database models
│   │   ├── ai/          # AI/ML components
│   │   └── core/        # Configuration
│   └── requirements.txt
├── frontend/            # Next.js frontend
│   ├── app/            # Pages (App Router)
│   ├── components/     # React components
│   └── lib/            # API client
├── docker-compose.yml
└── README.md
```

## 🎨 Демо данные

После загрузки seed данных, в системе будут доступны:

1. **Назарбаев Университет** - с программой по Computer Science
2. **КазНУ им. аль-Фараби** - с программой по IT
3. **КБТУ** - с программой по Нефтегазовому делу

## 🤝 Вклад в проект

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

MIT License

## 📞 Поддержка

Если возникли вопросы:
- Email: info@datahub.kz
- Telegram: @datahub_support

---

**Успешного запуска! 🚀**


