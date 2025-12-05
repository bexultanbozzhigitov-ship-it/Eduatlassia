# DataHub ВУЗ-ов "РК" 🎓

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)

## Общий каталог университетов Республики Казахстан с AI-ассистентом

Полнофункциональная веб-платформа для поиска и сравнения университетов Казахстана с интеграцией искусственного интеллекта для персонализированных рекомендаций.

![DataHub Preview](https://via.placeholder.com/800x400?text=DataHub+Preview)

---

## 🎯 Основные функции

### 1. 🏛️ Об университете
Полная информация о каждом университете:
- Миссия, история, достижения
- Лидерство и управление
- Контактная информация
- Аккредитации и рейтинги
- Фото и видео материалы

### 2. 📚 Академические программы
Каталог образовательных программ:
- Бакалавриат, Магистратура, Докторантура
- Подробное описание программ
- Стоимость обучения
- Доступные гранты
- Перспективы трудоустройства

### 3. 📝 Приём и поступление
Вся информация о поступлении:
- Требования к абитуриентам
- Сроки подачи документов
- Процедура поступления
- Стипендии и финансовая помощь
- Контакты приемной комиссии

### 4. 🎮 3D-туры
Виртуальные экскурсии:
- 360° панорамы кампуса
- Интерактивные 3D модели
- Видео-туры по университету
- Виртуальное знакомство с объектами

### 5. 🌍 Международное сотрудничество
Программы обмена:
- Партнерские университеты
- Программы двойного диплома
- Обмен студентами
- Исследовательское сотрудничество

### 6. ⚖️ Функция сравнения
Сравнение университетов и программ:
- До 5 университетов одновременно
- Детальное сравнение характеристик
- Визуализация данных
- Экспорт результатов

### 7. 🤖 AI-ассистент
Умный помощник на основе LLM:
- Персонализированные рекомендации
- Ответы на вопросы о университетах
- Помощь в выборе программы
- Семантический поиск
- Векторная база знаний (ChromaDB)

## 🏗️ Архитектура

```
prototype/
├── backend/          # FastAPI backend
│   ├── app/
│   │   ├── api/     # API endpoints
│   │   ├── models/  # Database models
│   │   ├── ai/      # AI/ML components
│   │   └── core/    # Config, security
│   └── requirements.txt
├── frontend/         # Next.js frontend
│   ├── app/
│   ├── components/
│   └── package.json
└── docker-compose.yml
```

## 🚀 Быстрый старт

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Docker
```bash
docker-compose up
```

## 🔧 Технологии

- **Backend**: FastAPI, PostgreSQL, SQLAlchemy
- **Frontend**: Next.js 14, React, Tailwind CSS, Three.js
- **AI/ML**: LangChain, OpenAI/Ollama, ChromaDB
- **Deployment**: Docker, Docker Compose

## 📝 Переменные окружения

Создайте `.env` файл в корне проекта:
```
DATABASE_URL=postgresql://user:password@localhost:5432/datahub
OPENAI_API_KEY=your_openai_key
SECRET_KEY=your_secret_key
```

## 📚 Документация

- 📖 **[Быстрый старт](QUICKSTART.md)** - Запустите проект за 5 минут
- 🔧 **[Полная настройка](SETUP.md)** - Детальная инструкция по установке
- 🚀 **[Развертывание](DEPLOYMENT.md)** - Production deployment guide
- 🏗️ **[Архитектура](ARCHITECTURE.md)** - Техническая архитектура системы
- 🔌 **[API Documentation](API_DOCUMENTATION.md)** - Полная документация API
- 🤝 **[Contributing](CONTRIBUTING.md)** - Как внести вклад в проект

## 🎓 Примеры использования

### Поиск университета через API

```python
import requests

# Получить все университеты в Астане
response = requests.get(
    'http://localhost:8000/api/universities',
    params={'city': 'Астана'}
)
universities = response.json()
```

### Чат с AI-ассистентом

```python
response = requests.post(
    'http://localhost:8000/api/ai/chat',
    json={'message': 'Порекомендуй мне IT программы с обучением на английском'}
)
answer = response.json()['answer']
```

### Сравнение университетов

```python
response = requests.post(
    'http://localhost:8000/api/comparison/universities',
    json=[1, 2, 3]  # IDs университетов
)
comparison = response.json()
```

## 🎯 Roadmap

### v1.0 (Текущая версия)
- ✅ 6 основных функций
- ✅ AI-ассистент
- ✅ REST API
- ✅ Адаптивный дизайн

### v1.1 (Q1 2025)
- [ ] Аутентификация пользователей
- [ ] Личный кабинет
- [ ] Избранные университеты
- [ ] Email уведомления

### v2.0 (Q2 2025)
- [ ] Мобильное приложение
- [ ] Расширенная аналитика
- [ ] Интеграция с вузами
- [ ] ML рекомендации

## 🤝 Вклад в проект

Мы приветствуем вклад от сообщества! См. [CONTRIBUTING.md](CONTRIBUTING.md)

### Как помочь:
- 🐛 Найти и исправить баги
- ✨ Добавить новые функции
- 📚 Улучшить документацию
- 🎨 Улучшить UI/UX
- 🧪 Написать тесты

## 📊 Статистика проекта

- **Backend**: 2000+ строк Python кода
- **Frontend**: 1500+ строк TypeScript/React
- **API Endpoints**: 30+
- **Database Tables**: 5
- **Components**: 15+

## 🙏 Благодарности

- OpenAI за GPT API
- Vercel за Next.js
- FastAPI за отличный фреймворк
- Сообществу open-source

## 📄 Лицензия

MIT License - см. [LICENSE](LICENSE) для деталей

