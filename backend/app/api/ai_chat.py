from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, List
from app.database import get_db

# Try Gemini first, then fallback
try:
    from app.ai.gemini import gemini_assistant as ai_assistant
    AI_AVAILABLE = True
    AI_TYPE = "gemini"
except ImportError:
    try:
        from app.ai.chat import ai_assistant
        AI_AVAILABLE = True
        AI_TYPE = "openai"
    except ImportError:
        ai_assistant = None
        AI_AVAILABLE = False
        AI_TYPE = None

router = APIRouter()

# Pydantic Schemas
class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    answer: str
    source_documents: List[str]
    session_id: Optional[str] = None

class RecommendationRequest(BaseModel):
    city: Optional[str] = None
    degree_type: Optional[str] = None
    field: Optional[str] = None
    max_tuition: Optional[float] = None
    language: Optional[str] = None

@router.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    """Чат с AI ассистентом"""
    if not AI_AVAILABLE:
        return ChatResponse(
            answer="AI ассистент временно недоступен. Для активации установите AI зависимости (langchain, openai) и укажите OPENAI_API_KEY.",
            source_documents=[],
            session_id=request.session_id
        )
    
    result = ai_assistant.chat(request.message)
    
    return ChatResponse(
        answer=result["answer"],
        source_documents=result["source_documents"],
        session_id=request.session_id
    )

@router.post("/recommendations")
async def get_recommendations(request: RecommendationRequest):
    """Получить рекомендации университетов на основе требований"""
    if not AI_AVAILABLE:
        return {
            "recommendations": "AI рекомендации недоступны. Установите AI зависимости для активации.",
            "source_documents": []
        }
    
    requirements = request.model_dump(exclude_none=True)
    result = ai_assistant.get_recommendations(requirements)
    
    return {
        "recommendations": result["answer"],
        "source_documents": result["source_documents"]
    }

@router.post("/load-data")
async def load_data_to_vectorstore(db: Session = Depends(get_db)):
    """Загрузить данные о университетах в векторное хранилище"""
    if not AI_AVAILABLE:
        raise HTTPException(status_code=503, detail="AI модули не установлены")
    
    try:
        result = UniversityDataLoader.load_all_data_to_vectorstore(db)
        return {
            "status": "success",
            "message": "Данные успешно загружены в векторное хранилище",
            "details": result
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Ошибка при загрузке данных: {str(e)}"
        )

@router.get("/status")
async def get_ai_status():
    """Проверить статус AI ассистента"""
    from app.core.config import settings
    
    return {
        "ai_enabled": AI_AVAILABLE,
        "ai_type": AI_TYPE,
        "model": settings.AI_MODEL,
        "gemini_configured": bool(settings.GEMINI_API_KEY)
    }


