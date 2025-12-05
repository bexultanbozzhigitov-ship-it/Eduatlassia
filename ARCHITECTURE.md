# 🏗️ Архитектура DataHub ВУЗ-ов РК

## Обзор системы

DataHub - это полнофункциональная веб-платформа с микросервисной архитектурой:

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│                      Next.js 14 + React                      │
│                    Tailwind CSS + Framer Motion              │
└─────────────────────┬───────────────────────────────────────┘
                      │ REST API
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                         Backend                              │
│                    FastAPI + Python 3.11                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   API Layer  │  │  AI Service  │  │  Data Layer  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────┬──────────────────┬──────────────────┬─────┘
                  │                  │                  │
                  ▼                  ▼                  ▼
         ┌───────────────┐  ┌──────────────┐  ┌──────────────┐
         │  PostgreSQL   │  │   ChromaDB   │  │    OpenAI    │
         │   Database    │  │Vector Store  │  │     API      │
         └───────────────┘  └──────────────┘  └──────────────┘
```

## Технологический стек

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js + React Three Fiber
- **State Management**: React Hooks + SWR
- **HTTP Client**: Axios
- **Icons**: Heroicons
- **Language**: TypeScript

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Database ORM**: SQLAlchemy 2.0
- **Migrations**: Alembic
- **API Docs**: Swagger/OpenAPI
- **Validation**: Pydantic v2

### AI/ML
- **LLM Framework**: LangChain
- **LLM Provider**: OpenAI (GPT-3.5-turbo)
- **Vector Database**: ChromaDB
- **Embeddings**: OpenAI text-embedding-ada-002
- **Alternative**: Ollama (для локального запуска)

### Database
- **Primary DB**: PostgreSQL 15
- **Vector DB**: ChromaDB
- **Schema**: Relational (5NF normalized)

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Web Server**: Uvicorn (ASGI)
- **Reverse Proxy**: Nginx (production)
- **CI/CD**: GitHub Actions (опционально)

## Структура базы данных

### ER Диаграмма

```
┌─────────────────┐
│   Universities  │
│─────────────────│
│ id (PK)         │
│ name            │
│ city            │
│ description     │
│ ...             │
└────────┬────────┘
         │
         │ 1:N
         │
    ┌────┴────┬────────┬────────┬──────────┐
    │         │        │        │          │
    ▼         ▼        ▼        ▼          ▼
┌─────────┐┌──────┐┌──────┐┌────────┐┌─────────┐
│Programs ││Tours ││Admis.││Intl.   ││...      │
└─────────┘└──────┘└──────┘└────────┘└─────────┘
```

### Таблицы

#### universities
- Основная информация об университетах
- История, миссия, достижения
- Контакты и местоположение
- Рейтинги и статистика

#### academic_programs
- Образовательные программы
- Степени (бакалавр, магистр, PhD)
- Стоимость и гранты
- Требования к поступлению

#### admissions
- Информация о поступлении
- Сроки подачи документов
- Стипендии и финансовая помощь
- Контакты приемной комиссии

#### tours_3d
- Виртуальные туры
- 360° панорамы
- 3D модели кампусов
- Интерактивные элементы

#### international_partnerships
- Партнерские университеты
- Программы обмена
- Двойные дипломы
- Научное сотрудничество

## API архитектура

### REST API структура

```
/api
  /universities          # CRUD операции
    GET    /             # Список университетов
    GET    /{id}         # Детали университета
    POST   /             # Создать университет
    GET    /{id}/stats   # Статистика
  
  /programs             # Программы обучения
    GET    /            # Список программ
    GET    /{id}        # Детали программы
    GET    /search      # Поиск программ
  
  /admissions           # Поступление
    GET    /            # Список
    GET    /{id}        # Детали
    GET    /{id}/deadlines
    GET    /{id}/financial
  
  /tours                # 3D туры
    GET    /            # Список туров
    GET    /{id}        # Детали тура
  
  /international        # Международное
    GET    /            # Партнерства
    GET    /countries/list
  
  /comparison           # Сравнение
    POST   /universities # Сравнить вузы
    POST   /programs     # Сравнить программы
  
  /ai                   # AI ассистент
    POST   /chat         # Чат с AI
    POST   /recommendations
    POST   /load-data
    GET    /status
```

### Аутентификация (будущее)
- JWT токены
- OAuth2 с password flow
- Refresh токены
- Role-based access control (RBAC)

## AI архитектура

### RAG (Retrieval Augmented Generation)

```
User Query
    │
    ▼
┌─────────────────┐
│  Embedding      │ → OpenAI Embeddings
│  Generation     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Vector Search  │ → ChromaDB
│  (Similarity)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Context        │ → Relevant documents
│  Retrieval      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  LLM (GPT)      │ → Generate answer
│  Generation     │
└────────┬────────┘
         │
         ▼
     Response
```

### Компоненты AI системы

1. **Embeddings Service** (`embeddings.py`)
   - Конвертация текста в векторы
   - Хранение в ChromaDB
   - Similarity search

2. **Chat Service** (`chat.py`)
   - Управление диалогом
   - Memory для контекста
   - Промпт-инжиниринг

3. **Data Loader** (`data_loader.py`)
   - Загрузка данных о университетах
   - Создание документов для векторизации
   - Периодическое обновление

### Prompt Engineering

```python
template = """
Ты - интеллектуальный помощник по университетам РК.
Твоя задача - помогать найти подходящий университет.

Контекст: {context}
История: {chat_history}
Вопрос: {question}

Ответь подробно и профессионально на русском языке.
"""
```

## Frontend архитектура

### App Router (Next.js 14)

```
app/
  ├── layout.tsx           # Root layout
  ├── page.tsx             # Home page
  ├── universities/
  │   └── page.tsx         # Universities list
  ├── programs/
  │   └── page.tsx         # Programs list
  ├── ai-assistant/
  │   └── page.tsx         # AI chat interface
  └── ...
```

### Компоненты

```
components/
  ├── Navbar.tsx           # Navigation
  ├── Footer.tsx           # Footer
  ├── UniversityCard.tsx   # University card
  └── ...
```

### State Management

- **Server State**: SWR для кеширования API запросов
- **Client State**: React useState/useContext
- **URL State**: Next.js router для фильтров

### Data Fetching

```typescript
// SWR для автоматического кеширования
const { data, error } = useSWR(
  '/api/universities',
  fetcher
);

// Custom API client
import { universitiesAPI } from '@/lib/api';
const universities = await universitiesAPI.getAll();
```

## Безопасность

### Backend Security

1. **CORS**: Настроенные origins
2. **SQL Injection**: SQLAlchemy ORM
3. **XSS**: Pydantic validation
4. **Rate Limiting**: Для AI endpoints
5. **Environment Variables**: Secrets не в коде

### Frontend Security

1. **XSS Protection**: React автоматическая защита
2. **CSRF**: SameSite cookies (будущее)
3. **HTTPS**: В production
4. **Input Validation**: На клиенте и сервере

## Производительность

### Backend Optimization

- **Database Indexing**: На часто запрашиваемые поля
- **Query Optimization**: Eager loading для relationships
- **Caching**: Redis (опционально)
- **Connection Pooling**: SQLAlchemy pool

### Frontend Optimization

- **Code Splitting**: Next.js автоматически
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: React.lazy для компонентов
- **Memoization**: useMemo, React.memo

### AI Optimization

- **Vector Search**: ChromaDB для быстрого поиска
- **Caching**: Кеширование частых запросов
- **Batch Processing**: Группировка embeddings

## Масштабирование

### Горизонтальное

```
Load Balancer (Nginx)
        │
    ┌───┴───┬────────┬────────┐
    │       │        │        │
Backend Backend Backend Backend
  #1      #2       #3       #4
    │       │        │        │
    └───────┴────────┴────────┘
              │
        PostgreSQL
        (Replicas)
```

### Вертикальное

- Увеличение CPU/RAM
- SSD для базы данных
- Dedicated AI service

## Мониторинг

### Метрики

- **Response Time**: API endpoints
- **Error Rate**: 4xx, 5xx errors
- **Database**: Query performance
- **AI**: Token usage, response time

### Логирование

```python
import logging

logger = logging.getLogger(__name__)
logger.info("University created", extra={"id": university.id})
```

### Health Checks

```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": check_db(),
        "ai": check_ai()
    }
```

## Тестирование

### Backend Tests

```python
# Unit tests
def test_get_university():
    response = client.get("/api/universities/1")
    assert response.status_code == 200

# Integration tests
def test_create_and_get_university():
    # Create
    create_response = client.post("/api/universities", json={...})
    # Get
    get_response = client.get(f"/api/universities/{id}")
```

### Frontend Tests

```typescript
// Component tests
describe('UniversityCard', () => {
  it('renders university name', () => {
    render(<UniversityCard university={mockUniversity} />);
    expect(screen.getByText('НУ')).toBeInTheDocument();
  });
});

// E2E tests (Playwright/Cypress)
test('can search universities', async ({ page }) => {
  await page.goto('/universities');
  await page.fill('input[name="search"]', 'Астана');
  // ...assertions
});
```

## Будущие улучшения

### Краткосрочные
- [ ] Аутентификация пользователей
- [ ] Личный кабинет
- [ ] Избранные университеты
- [ ] Уведомления о дедлайнах

### Среднесрочные
- [ ] Мобильное приложение
- [ ] Расширенная аналитика
- [ ] Интеграция с ENIC-NARIC
- [ ] Система рекомендаций на основе ML

### Долгосрочные
- [ ] Blockchain для верификации дипломов
- [ ] VR туры
- [ ] AI-карьерный консультант
- [ ] Интеграция с университетскими CRM

---

## Ресурсы

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [LangChain Docs](https://python.langchain.com/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

## Контакты

- Архитектурные вопросы: arch@datahub.kz
- Technical Lead: tech@datahub.kz


