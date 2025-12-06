from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.models.user import User
from app.api.auth import get_current_user

# Try Gemini first, then fallback
try:
    from app.ai.gemini import gemini_assistant as ai_assistant
    AI_AVAILABLE = True
except ImportError:
    try:
        from app.ai.chat import ai_assistant
        AI_AVAILABLE = True
    except ImportError:
        ai_assistant = None
        AI_AVAILABLE = False

router = APIRouter()

class UniversityRecommendation(BaseModel):
    university_name: str
    match_score: int  # 0-100
    reasons: List[str]
    programs: List[str]
    city: str
    tuition_range: Optional[str]
    scholarships_available: bool

class RecommendationsResponse(BaseModel):
    recommendations: str
    universities: List[dict]
    profile_summary: dict
    generated_at: datetime

def generate_basic_recommendations(user: User) -> str:
    """Базовые рекомендации без AI"""
    recommendations = []
    recommendations.append("## Рекомендации университетов на основе вашего профиля\n")
    
    if user.interests:
        if any(i in user.interests for i in ['IT и технологии', 'Программирование']):
            recommendations.append("### 🖥️ Для IT направления:")
            recommendations.append("- **Назарбаев Университет** - топовые программы в Computer Science")
            recommendations.append("- **КБТУ** - сильная школа IT, связи с индустрией")
            recommendations.append("- **Astana IT University** - современные программы")
            recommendations.append("")
        
        if any(i in user.interests for i in ['Медицина', 'Биология']):
            recommendations.append("### 🏥 Для медицины:")
            recommendations.append("- **Казахский национальный медицинский университет**")
            recommendations.append("- **Медицинский университет Астана**")
            recommendations.append("- **Назарбаев Университет** - School of Medicine")
            recommendations.append("")
        
        if any(i in user.interests for i in ['Бизнес и экономика', 'Экономика']):
            recommendations.append("### 💼 Для бизнеса:")
            recommendations.append("- **KIMEP University** - международные программы MBA")
            recommendations.append("- **Назарбаев Университет** - Graduate School of Business")
            recommendations.append("- **Almaty Management University**")
            recommendations.append("")
    
    if user.preferred_city:
        recommendations.append(f"\n📍 *Учитывая ваш выбор города {user.preferred_city}*")
    
    if user.scholarship_needed:
        recommendations.append("\n💰 *Обратите внимание на государственные гранты и программу Болашак*")
    
    if not recommendations or len(recommendations) <= 1:
        recommendations.append("Заполните профиль подробнее для более точных рекомендаций!")
        recommendations.append("\nПопулярные университеты Казахстана:")
        recommendations.append("- Назарбаев Университет")
        recommendations.append("- КазНУ им. аль-Фараби") 
        recommendations.append("- КБТУ")
        recommendations.append("- KIMEP")
    
    return "\n".join(recommendations)

def build_user_profile_prompt(user: User) -> str:
    """Построить промпт на основе профиля пользователя"""
    parts = []
    
    parts.append("Найди подходящие университеты для абитуриента со следующим профилем:")
    
    if user.full_name:
        parts.append(f"Имя: {user.full_name}")
    
    if user.city:
        parts.append(f"Город проживания: {user.city}")
    
    if user.current_education:
        parts.append(f"Текущее образование: {user.current_education}")
    
    if user.graduation_year:
        parts.append(f"Год окончания: {user.graduation_year}")
    
    if user.gpa:
        parts.append(f"Средний балл: {user.gpa}")
    
    if user.ent_score:
        parts.append(f"Балл ЕНТ: {user.ent_score}")
    
    if user.skills and len(user.skills) > 0:
        parts.append(f"Навыки и умения: {', '.join(user.skills)}")
    
    if user.interests and len(user.interests) > 0:
        parts.append(f"Интересы: {', '.join(user.interests)}")
    
    if user.subjects and len(user.subjects) > 0:
        parts.append(f"Любимые предметы: {', '.join(user.subjects)}")
    
    if user.languages and len(user.languages) > 0:
        parts.append(f"Знание языков: {', '.join(user.languages)}")
    
    if user.preferred_degree:
        parts.append(f"Желаемая степень: {user.preferred_degree}")
    
    if user.preferred_city:
        parts.append(f"Предпочитаемый город для учёбы: {user.preferred_city}")
    
    if user.preferred_language:
        parts.append(f"Предпочитаемый язык обучения: {user.preferred_language}")
    
    if user.max_tuition:
        parts.append(f"Максимальная стоимость обучения: {user.max_tuition} тг в год")
    
    if user.scholarship_needed:
        parts.append("Нужна стипендия/грант")
    
    if user.dormitory_needed:
        parts.append("Нужно общежитие")
    
    if user.dream_profession:
        parts.append(f"Мечта о профессии: {user.dream_profession}")
    
    if user.career_goals:
        parts.append(f"Карьерные цели: {user.career_goals}")
    
    if user.achievements and len(user.achievements) > 0:
        parts.append(f"Достижения: {', '.join(user.achievements)}")
    
    parts.append("\nПредложи 3-5 наиболее подходящих университетов Казахстана с обоснованием выбора, подходящими программами и информацией о стоимости/стипендиях.")
    
    return "\n".join(parts)

@router.get("/for-me")
async def get_personalized_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Получить персонализированные рекомендации университетов на основе профиля"""
    
    if not AI_AVAILABLE:
        # Fallback без AI - просто базовые рекомендации
        return {
            "recommendations": generate_basic_recommendations(current_user),
            "source_documents": [],
            "profile_summary": {
                "interests": current_user.interests or [],
                "skills": current_user.skills or [],
                "subjects": current_user.subjects or [],
                "preferred_degree": current_user.preferred_degree,
                "preferred_city": current_user.preferred_city,
                "dream_profession": current_user.dream_profession,
                "ent_score": current_user.ent_score
            },
            "generated_at": datetime.utcnow().isoformat(),
            "ai_enabled": False
        }
    
    # Строим промпт на основе профиля
    prompt = build_user_profile_prompt(current_user)
    
    # Получаем рекомендации от AI
    result = ai_assistant.chat(prompt)
    
    # Формируем краткое описание профиля
    profile_summary = {
        "interests": current_user.interests or [],
        "skills": current_user.skills or [],
        "subjects": current_user.subjects or [],
        "preferred_degree": current_user.preferred_degree,
        "preferred_city": current_user.preferred_city,
        "dream_profession": current_user.dream_profession,
        "ent_score": current_user.ent_score
    }
    
    # Сохраняем рекомендации в профиль пользователя
    current_user.last_recommendations = {
        "text": result["answer"],
        "sources": result["source_documents"],
        "generated_at": datetime.utcnow().isoformat()
    }
    current_user.recommendations_updated_at = datetime.utcnow()
    db.commit()
    
    return {
        "recommendations": result["answer"],
        "source_documents": result["source_documents"],
        "profile_summary": profile_summary,
        "generated_at": datetime.utcnow().isoformat()
    }

@router.get("/quick")
async def get_quick_recommendations(
    interests: Optional[str] = None,
    skills: Optional[str] = None,
    degree: Optional[str] = None,
    city: Optional[str] = None,
    max_tuition: Optional[int] = None
):
    """Быстрые рекомендации без авторизации"""
    
    if not AI_AVAILABLE:
        # Базовые рекомендации без AI
        recs = ["## Быстрые рекомендации университетов\n"]
        if interests:
            recs.append(f"По интересам: {interests}")
        recs.append("\n**Топ университеты Казахстана:**")
        recs.append("1. Назарбаев Университет - лучший рейтинг")
        recs.append("2. КазНУ им. аль-Фараби - крупнейший вуз")
        recs.append("3. КБТУ - техническое направление")
        recs.append("4. KIMEP - бизнес и экономика")
        recs.append("5. ЕНУ им. Гумилёва - в Астане")
        return {
            "recommendations": "\n".join(recs),
            "source_documents": [],
            "ai_enabled": False
        }
    
    parts = ["Найди подходящие университеты Казахстана для абитуриента:"]
    
    if interests:
        parts.append(f"Интересы: {interests}")
    if skills:
        parts.append(f"Навыки: {skills}")
    if degree:
        parts.append(f"Желаемая степень: {degree}")
    if city:
        parts.append(f"Предпочитаемый город: {city}")
    if max_tuition:
        parts.append(f"Максимальная стоимость: {max_tuition} тг")
    
    parts.append("\nПредложи 3-5 подходящих университетов с обоснованием.")
    
    prompt = "\n".join(parts)
    result = ai_assistant.chat(prompt)
    
    return {
        "recommendations": result["answer"],
        "source_documents": result["source_documents"],
        "ai_enabled": True
    }

@router.get("/cached")
async def get_cached_recommendations(
    current_user: User = Depends(get_current_user)
):
    """Получить кэшированные рекомендации"""
    if not current_user.last_recommendations:
        return {"message": "Нет сохранённых рекомендаций", "has_cache": False}
    
    return {
        "has_cache": True,
        "recommendations": current_user.last_recommendations,
        "updated_at": current_user.recommendations_updated_at
    }

