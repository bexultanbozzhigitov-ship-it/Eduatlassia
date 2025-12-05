# 🚀 Руководство по развертыванию DataHub ВУЗ-ов РК

## Развертывание на Production

### 1. Подготовка сервера

Требования:
- Ubuntu 20.04 LTS или выше
- 2+ CPU cores
- 4GB+ RAM
- 20GB+ свободного места
- Docker и Docker Compose

### 2. Установка зависимостей

```bash
# Обновление системы
sudo apt update && sudo apt upgrade -y

# Установка Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Установка Docker Compose
sudo apt install docker-compose -y

# Добавление пользователя в группу docker
sudo usermod -aG docker $USER
```

### 3. Клонирование проекта

```bash
git clone https://github.com/your-repo/datahub-rk.git
cd datahub-rk
```

### 4. Настройка Production переменных

Создайте `.env` файл:

```env
# Database
DATABASE_URL=postgresql://postgres:STRONG_PASSWORD@postgres:5432/datahub_db

# OpenAI
OPENAI_API_KEY=your_production_api_key

# Security
SECRET_KEY=generate_strong_secret_key_here
ALGORITHM=HS256

# Frontend
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# CORS
CORS_ORIGINS=["https://yourdomain.com"]
```

**Важно**: Замените все placeholder значения на безопасные!

### 5. Настройка Nginx

```nginx
# /etc/nginx/sites-available/datahub

# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Активируйте конфигурацию:

```bash
sudo ln -s /etc/nginx/sites-available/datahub /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6. SSL сертификат (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx -y

sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d api.yourdomain.com
```

### 7. Запуск приложения

```bash
# Production сборка и запуск
docker-compose -f docker-compose.prod.yml up -d --build

# Загрузка данных
docker-compose exec backend python -m app.seed_data

# Инициализация AI
curl -X POST https://api.yourdomain.com/api/ai/load-data
```

### 8. Настройка автоматических backup

Создайте скрипт `/opt/datahub/backup.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/opt/datahub/backups"
DATE=$(date +%Y%m%d_%H%M%S)

# Database backup
docker-compose exec -T postgres pg_dump -U postgres datahub_db > $BACKUP_DIR/db_$DATE.sql

# ChromaDB backup
tar -czf $BACKUP_DIR/chroma_$DATE.tar.gz ./chroma_db

# Keep only last 7 days
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

Добавьте в crontab:

```bash
# Backup каждый день в 2:00
0 2 * * * /opt/datahub/backup.sh
```

## Развертывание на облачных платформах

### AWS (Amazon Web Services)

1. **EC2 Instance**:
   - Type: t3.medium или выше
   - Storage: 30GB EBS
   - Security Group: открыть порты 80, 443

2. **RDS (PostgreSQL)**:
   - Создайте RDS instance
   - Обновите DATABASE_URL в .env

3. **S3 (для статики)**:
   - Bucket для изображений университетов
   - CloudFront CDN

### DigitalOcean

1. **Droplet**:
   - 4GB RAM / 2 vCPU
   - Ubuntu 20.04

2. **Managed Database**:
   - PostgreSQL cluster

3. **Spaces (S3-compatible)**:
   - Для медиа файлов

### Heroku

```bash
# Login
heroku login

# Create app
heroku create datahub-backend
heroku create datahub-frontend

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev -a datahub-backend

# Deploy Backend
cd backend
git subtree push --prefix backend heroku master

# Deploy Frontend
cd frontend
git subtree push --prefix frontend heroku master
```

## Мониторинг и Логи

### 1. Установка Prometheus + Grafana

```bash
docker-compose -f docker-compose.monitoring.yml up -d
```

### 2. Логирование

Просмотр логов:

```bash
# Все сервисы
docker-compose logs -f

# Только backend
docker-compose logs -f backend

# Только frontend
docker-compose logs -f frontend
```

### 3. Health checks

```bash
# Backend health
curl https://api.yourdomain.com/health

# AI status
curl https://api.yourdomain.com/api/ai/status
```

## Обновление приложения

```bash
# Получить последние изменения
git pull origin main

# Пересобрать и перезапустить
docker-compose down
docker-compose up -d --build

# Применить миграции (если есть)
docker-compose exec backend alembic upgrade head
```

## Масштабирование

### Горизонтальное масштабирование

1. **Load Balancer** (Nginx/HAProxy)
2. **Multiple Backend Instances**
3. **Redis для кеширования**
4. **Separate AI service**

### Вертикальное масштабирование

- Увеличить ресурсы сервера
- Оптимизировать базу данных (indexes, query optimization)
- Использовать CDN для статики

## Безопасность

### Checklist

- [ ] HTTPS включен (SSL/TLS)
- [ ] Firewall настроен (UFW/iptables)
- [ ] Strong passwords для БД
- [ ] SECRET_KEY генерирован безопасно
- [ ] Rate limiting включен
- [ ] CORS правильно настроен
- [ ] Регулярные backup
- [ ] Мониторинг логов
- [ ] Обновления системы
- [ ] API key rotation

### Рекомендации

1. Используйте secrets management (Vault, AWS Secrets Manager)
2. Настройте fail2ban для защиты от брутфорса
3. Регулярно обновляйте зависимости
4. Проводите security audits

## Troubleshooting

### Backend не запускается

```bash
# Проверить логи
docker-compose logs backend

# Проверить подключение к БД
docker-compose exec backend python -c "from app.database import engine; print(engine.url)"
```

### Высокая нагрузка на CPU

- Проверьте AI запросы (возможно нужен rate limiting)
- Оптимизируйте database queries
- Добавьте Redis кеширование

### База данных переполнена

```bash
# Очистка старых данных
docker-compose exec postgres psql -U postgres datahub_db

# Vacuum
VACUUM FULL;

# Reindex
REINDEX DATABASE datahub_db;
```

## Контакты и поддержка

- Email: support@datahub.kz
- Telegram: @datahub_support
- GitHub Issues: https://github.com/your-repo/issues

---

**Удачного развертывания! 🎉**


