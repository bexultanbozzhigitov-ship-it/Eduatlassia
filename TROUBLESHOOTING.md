# 🔧 Решение проблем DataHub ВУЗ-ов РК

## ❌ PostgreSQL Connection Error

### Ошибка:
```
psycopg2.OperationalError: connection to server at "localhost", port 5432 failed
```

### Причина:
PostgreSQL не запущен или недоступен.

### Решение:

#### Вариант 1: Использовать Docker (РЕКОМЕНДУЕТСЯ)

```bash
# Запустите все сервисы через Docker
docker-compose up -d

# Проверьте статус
docker-compose ps
```

#### Вариант 2: Установить PostgreSQL локально

**Windows:**
1. Скачайте PostgreSQL: https://www.postgresql.org/download/windows/
2. Установите PostgreSQL 15
3. Запустите службу:
   ```powershell
   # Запустить службу
   net start postgresql-x64-15
   
   # Или через Services (Win+R -> services.msc)
   # Найдите postgresql-x64-15 и запустите
   ```

4. Создайте базу данных:
   ```bash
   psql -U postgres
   CREATE DATABASE datahub_db;
   \q
   ```

5. Обновите `.env`:
   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/datahub_db
   ```

**macOS:**
```bash
# Установка через Homebrew
brew install postgresql@15
brew services start postgresql@15

# Создать БД
createdb datahub_db
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql-15
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Создать БД
sudo -u postgres createdb datahub_db
```

---

## ⚠️ LangChain Deprecation Warnings

### Ошибка:
```
LangChainDeprecationWarning: Importing from langchain is deprecated
```

### Решение:

Я уже исправил импорты в коде. Обновите зависимости:

```bash
cd backend
pip install -r requirements.txt --upgrade
```

Или переустановите:
```bash
pip uninstall langchain langchain-openai langchain-community
pip install langchain==0.1.0 langchain-community==0.0.10 langchain-openai==0.0.2
```

---

## 🐳 Рекомендуемый способ запуска

### Используйте Docker!

```bash
# 1. Остановите локальный backend (если запущен)
# Ctrl+C в терминале

# 2. Запустите через Docker
docker-compose up -d

# 3. Проверьте логи
docker-compose logs -f backend

# 4. Проверьте доступность
curl http://localhost:8000/health
```

### Преимущества Docker:
- ✅ PostgreSQL автоматически запущен
- ✅ Все зависимости настроены
- ✅ Правильная версия Python
- ✅ Изолированная среда
- ✅ Легко остановить/запустить

---

## 🔍 Проверка статуса

### Проверить PostgreSQL

**Docker:**
```bash
docker-compose ps postgres
```

**Локально (Windows):**
```powershell
# PowerShell
Get-Service postgresql-x64-15

# Или
sc query postgresql-x64-15
```

**Локально (Linux/macOS):**
```bash
sudo systemctl status postgresql
# или
pg_isready
```

### Проверить Backend

```bash
# Через Docker
docker-compose logs backend

# Проверить API
curl http://localhost:8000/health
```

### Проверить базу данных

```bash
# Через Docker
docker-compose exec postgres psql -U postgres -d datahub_db -c "\dt"

# Локально
psql -U postgres -d datahub_db -c "\dt"
```

---

## 🛑 Порты заняты

### Ошибка:
```
Error: Bind for 0.0.0.0:5432 failed: port is already allocated
```

### Решение:

**Проверить какой процесс использует порт:**

Windows:
```powershell
netstat -ano | findstr :5432
netstat -ano | findstr :8000
netstat -ano | findstr :3000
```

**Остановить процесс:**
```powershell
# Найдите PID из предыдущей команды
taskkill /PID <PID> /F
```

**Или измените порты в docker-compose.yml:**
```yaml
services:
  postgres:
    ports:
      - "5433:5432"  # Внешний порт 5433 вместо 5432
  
  backend:
    ports:
      - "8001:8000"  # Внешний порт 8001 вместо 8000
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/datahub_db
```

---

## 📦 Проблемы с зависимостями

### Ошибка: ModuleNotFoundError

```bash
# Переустановите зависимости
cd backend
pip install -r requirements.txt --force-reinstall

# Или пересоздайте venv
rm -rf venv
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

---

## 🤖 AI не работает

### Проблема 1: OPENAI_API_KEY не настроен

**Проверка:**
```bash
# Через Docker
docker-compose exec backend python -c "from app.core.config import settings; print(settings.OPENAI_API_KEY[:10] if settings.OPENAI_API_KEY else 'NOT SET')"
```

**Решение:**
1. Получите API ключ: https://platform.openai.com/api-keys
2. Добавьте в `.env`:
   ```env
   OPENAI_API_KEY=sk-...your-key...
   ```
3. Перезапустите:
   ```bash
   docker-compose restart backend
   ```

### Проблема 2: Векторная БД не инициализирована

**Решение:**
```bash
# Загрузите данные
curl -X POST http://localhost:8000/api/ai/load-data

# Проверьте статус
curl http://localhost:8000/api/ai/status
```

---

## 🔄 Полная переустановка

Если ничего не помогает:

```bash
# 1. Остановите и удалите все
docker-compose down -v

# 2. Удалите образы
docker-compose down --rmi all

# 3. Очистите данные
rm -rf chroma_db/

# 4. Пересоздайте .env
cp .env.example .env
# Отредактируйте .env

# 5. Запустите заново
docker-compose up -d --build

# 6. Загрузите данные
docker-compose exec backend python -m app.seed_data
curl -X POST http://localhost:8000/api/ai/load-data
```

---

## 📞 Все еще не работает?

1. **Проверьте логи:**
   ```bash
   docker-compose logs -f
   ```

2. **Проверьте Docker:**
   ```bash
   docker --version
   docker-compose --version
   docker ps
   ```

3. **Создайте issue:**
   https://github.com/your-repo/issues

4. **Контакты:**
   - Email: support@datahub.kz
   - Telegram: @datahub_support

---

## ✅ Чеклист перед запуском

- [ ] Docker Desktop запущен (Windows/Mac)
- [ ] `.env` файл создан и настроен
- [ ] `OPENAI_API_KEY` добавлен в `.env`
- [ ] Порты 3000, 8000, 5432 свободны
- [ ] Достаточно места на диске (минимум 2GB)
- [ ] Интернет подключение (для скачивания образов)

---

Следуйте этим инструкциям, и ваш проект заработает! 🚀


