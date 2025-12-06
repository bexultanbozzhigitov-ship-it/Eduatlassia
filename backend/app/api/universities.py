from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional, Union, Any
from app.database import get_db
from app.models.university import University
from pydantic import BaseModel

router = APIRouter()

# Pydantic Schemas
class UniversityBase(BaseModel):
    name: str
    name_kz: Optional[str] = None
    name_en: Optional[str] = None
    description: Optional[str] = None
    mission: Optional[str] = None
    history: Optional[str] = None
    city: Optional[str] = None
    address: Optional[str] = None
    website: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    student_count: Optional[int] = None
    faculty_count: Optional[int] = None
    founded_year: Optional[int] = None
    logo_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    rector: Optional[str] = None

class UniversityResponse(UniversityBase):
    id: int
    achievements: Optional[Any] = None
    leadership: Optional[Any] = None
    images: Optional[Any] = None
    ranking_national: Optional[int] = None
    ranking_international: Optional[int] = None
    
    class Config:
        from_attributes = True

@router.get("/")
async def get_universities(
    skip: int = 0,
    limit: int = 100,
    city: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Получить список всех университетов"""
    query = db.query(University)
    
    if city:
        query = query.filter(University.city == city)
    
    universities = query.offset(skip).limit(limit).all()
    
    # Преобразуем в словари, сохраняя все поля как есть
    result = []
    for uni in universities:
        uni_dict = {
            "id": uni.id,
            "name": uni.name,
            "name_kz": uni.name_kz,
            "name_en": uni.name_en,
            "description": uni.description,
            "mission": uni.mission,
            "history": uni.history,
            "city": uni.city,
            "address": uni.address,
            "website": uni.website,
            "email": uni.email,
            "phone": uni.phone,
            "student_count": uni.student_count,
            "faculty_count": uni.faculty_count,
            "founded_year": uni.founded_year,
            "logo_url": uni.logo_url,
            "cover_image_url": uni.cover_image_url,
            "rector": uni.rector,
            "ranking_national": uni.ranking_national,
            "ranking_international": uni.ranking_international,
            "achievements": uni.achievements,  # Может быть list или dict
            "leadership": uni.leadership,
            "images": uni.images,
        }
        result.append(uni_dict)
    
    return result

@router.get("/{university_id}", response_model=UniversityResponse)
async def get_university(university_id: int, db: Session = Depends(get_db)):
    """Получить информацию о конкретном университете"""
    university = db.query(University).filter(University.id == university_id).first()
    
    if not university:
        raise HTTPException(status_code=404, detail="Университет не найден")
    
    return university

@router.post("/", response_model=UniversityResponse)
async def create_university(university: UniversityBase, db: Session = Depends(get_db)):
    """Создать новый университет"""
    db_university = University(**university.model_dump())
    db.add(db_university)
    db.commit()
    db.refresh(db_university)
    return db_university

@router.get("/{university_id}/stats")
async def get_university_stats(university_id: int, db: Session = Depends(get_db)):
    """Получить статистику университета"""
    university = db.query(University).filter(University.id == university_id).first()
    
    if not university:
        raise HTTPException(status_code=404, detail="Университет не найден")
    
    return {
        "student_count": university.student_count,
        "faculty_count": university.faculty_count,
        "founded_year": university.founded_year,
        "ranking_national": university.ranking_national,
        "ranking_international": university.ranking_international,
        "programs_count": len(university.programs) if university.programs else 0
    }


