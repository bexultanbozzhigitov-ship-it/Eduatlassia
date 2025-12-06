from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, JSON
from sqlalchemy.sql import func
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    
    # Профиль пользователя
    avatar_url = Column(String(500), nullable=True)
    phone = Column(String(50), nullable=True)
    city = Column(String(100), nullable=True)
    birth_date = Column(String(20), nullable=True)
    
    # Образование
    current_education = Column(String(100), nullable=True)  # школа, колледж, универ и т.д.
    graduation_year = Column(Integer, nullable=True)
    school_name = Column(String(255), nullable=True)
    gpa = Column(String(10), nullable=True)
    ent_score = Column(Integer, nullable=True)  # Балл ЕНТ
    
    # Интересы и умения (JSON массивы)
    skills = Column(JSON, default=list)  # ["Python", "Математика", "Физика"]
    interests = Column(JSON, default=list)  # ["IT", "Медицина", "Бизнес"]
    subjects = Column(JSON, default=list)  # Любимые предметы ["Математика", "Информатика"]
    languages = Column(JSON, default=list)  # ["Казахский", "Русский", "Английский"]
    
    # Предпочтения для обучения
    preferred_degree = Column(String(50), nullable=True)  # бакалавр, магистр
    preferred_city = Column(String(100), nullable=True)
    preferred_language = Column(String(50), nullable=True)  # Язык обучения
    max_tuition = Column(Integer, nullable=True)  # Макс. стоимость обучения
    scholarship_needed = Column(Boolean, default=False)
    dormitory_needed = Column(Boolean, default=False)
    
    # Карьерные цели
    career_goals = Column(Text, nullable=True)
    dream_profession = Column(String(255), nullable=True)
    
    # О себе
    about_me = Column(Text, nullable=True)
    achievements = Column(JSON, default=list)  # Достижения
    
    # Системные поля
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # AI рекомендации (кэш)
    last_recommendations = Column(JSON, nullable=True)
    recommendations_updated_at = Column(DateTime(timezone=True), nullable=True)

