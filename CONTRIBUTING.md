# 🤝 Contributing to DataHub ВУЗ-ов РК

Спасибо за ваш интерес к проекту! Мы приветствуем любой вклад.

## Как внести вклад

### 1. Fork проекта

Нажмите кнопку "Fork" в правом верхнем углу страницы репозитория.

### 2. Клонируйте ваш fork

```bash
git clone https://github.com/your-username/datahub-rk.git
cd datahub-rk
```

### 3. Создайте ветку для вашей фичи

```bash
git checkout -b feature/amazing-feature
```

Используйте понятные названия веток:
- `feature/название-фичи` - для новых функций
- `fix/описание-бага` - для исправлений
- `docs/что-обновили` - для документации
- `refactor/что-рефакторили` - для рефакторинга

### 4. Внесите изменения

Следуйте стандартам кода:

#### Python (Backend)
- PEP 8 style guide
- Type hints где возможно
- Docstrings для функций и классов
- Black для форматирования

```python
def get_university(university_id: int) -> University:
    """
    Получить университет по ID.
    
    Args:
        university_id: ID университета
        
    Returns:
        University: Объект университета
        
    Raises:
        HTTPException: Если университет не найден
    """
    pass
```

#### TypeScript (Frontend)
- ESLint конфигурация проекта
- Prettier для форматирования
- Meaningful variable names
- Component documentation

```typescript
/**
 * Компонент карточки университета
 * @param university - Данные университета
 */
export function UniversityCard({ university }: Props) {
  // ...
}
```

### 5. Напишите тесты

Backend:
```python
# tests/test_universities.py
def test_get_university():
    response = client.get("/api/universities/1")
    assert response.status_code == 200
    assert response.json()["id"] == 1
```

Frontend:
```typescript
// __tests__/UniversityCard.test.tsx
describe('UniversityCard', () => {
  it('renders university name', () => {
    // test implementation
  });
});
```

### 6. Commit изменения

Используйте понятные commit сообщения:

```bash
git commit -m "feat: добавить фильтр по городам в список университетов"
```

Формат commit сообщений:
- `feat:` - новая функциональность
- `fix:` - исправление бага
- `docs:` - изменения в документации
- `style:` - форматирование кода
- `refactor:` - рефакторинг
- `test:` - добавление тестов
- `chore:` - изменения в build процессе

### 7. Push в ваш fork

```bash
git push origin feature/amazing-feature
```

### 8. Создайте Pull Request

1. Перейдите на страницу вашего fork на GitHub
2. Нажмите "New Pull Request"
3. Выберите ветку с вашими изменениями
4. Заполните описание PR:
   - Что изменено
   - Почему это нужно
   - Как протестировать
   - Screenshots (если UI изменения)

Пример описания PR:

```markdown
## Описание
Добавлен фильтр по городам в список университетов

## Изменения
- Добавлен dropdown для выбора города
- Обновлен API endpoint для поддержки фильтрации
- Добавлены тесты

## Тестирование
1. Открыть страницу /universities
2. Выбрать город в dropdown
3. Проверить, что показываются только университеты из выбранного города

## Screenshots
![Фильтр](link-to-image)
```

## Что можно улучшить

### 🐛 Найти и исправить баги
- Проверьте [Issues](https://github.com/your-repo/issues) с меткой `bug`
- Воспроизведите баг
- Создайте PR с исправлением

### ✨ Добавить новую функциональность
- Проверьте [Issues](https://github.com/your-repo/issues) с меткой `enhancement`
- Обсудите реализацию в issue перед началом
- Создайте PR

### 📚 Улучшить документацию
- Исправить опечатки
- Добавить примеры
- Перевести на другие языки
- Улучшить README

### 🎨 Улучшить UI/UX
- Сделать дизайн более современным
- Улучшить адаптивность
- Добавить анимации
- Улучшить accessibility

### 🧪 Добавить тесты
- Unit tests
- Integration tests
- E2E tests

## Стандарты кода

### Backend (Python)

```python
# ✅ Good
def calculate_tuition_discount(
    base_fee: float,
    scholarship_percentage: float
) -> float:
    """Calculate tuition fee after scholarship discount."""
    return base_fee * (1 - scholarship_percentage / 100)

# ❌ Bad
def calc(x, y):
    return x * (1 - y / 100)
```

### Frontend (TypeScript/React)

```typescript
// ✅ Good
interface UniversityCardProps {
  university: University;
  onSelect?: (id: number) => void;
}

export function UniversityCard({ university, onSelect }: UniversityCardProps) {
  return (
    <div className="university-card">
      <h3>{university.name}</h3>
      {/* ... */}
    </div>
  );
}

// ❌ Bad
export function Card(props: any) {
  return <div>{props.data.n}</div>;
}
```

## Review Process

1. **Automated checks**: GitHub Actions запустит тесты и линтеры
2. **Code review**: Maintainer проверит код
3. **Changes requested**: Внесите запрошенные изменения
4. **Approved**: PR будет смержен в main

## Код поведения

### Наши обязательства

- Уважительное отношение ко всем участникам
- Конструктивная критика
- Фокус на улучшении проекта
- Помощь новичкам

### Неприемлемое поведение

- Оскорбления и личные нападки
- Харассмент
- Публикация чужой личной информации
- Любое поведение, которое можно считать неуместным

## Вопросы?

Если у вас есть вопросы:
- Создайте [Issue](https://github.com/your-repo/issues)
- Напишите в [Discussions](https://github.com/your-repo/discussions)
- Email: contribute@datahub.kz
- Telegram: @datahub_dev

## Лицензия

Внося вклад, вы соглашаетесь, что ваши изменения будут лицензированы под MIT License.

---

Спасибо за ваш вклад! 🎉


