from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.tour import Tour3D
from pydantic import BaseModel

router = APIRouter()

# Pydantic Schemas
class TourBase(BaseModel):
    name: str
    description: Optional[str] = None
    tour_type: Optional[str] = None
    tour_url: Optional[str] = None
    preview_image_url: Optional[str] = None
    duration_minutes: Optional[int] = None

class TourResponse(TourBase):
    id: int
    university_id: int
    scenes: Optional[dict] = None
    hotspots: Optional[dict] = None
    views_count: int = 0
    
    class Config:
        from_attributes = True

@router.get("/", response_model=List[TourResponse])
async def get_tours(
    university_id: Optional[int] = None,
    db: Session = Depends(get_db)
):
    """Получить список 3D туров"""
    query = db.query(Tour3D)
    
    if university_id:
        query = query.filter(Tour3D.university_id == university_id)
    
    tours = query.all()
    return tours

@router.get("/{tour_id}", response_model=TourResponse)
async def get_tour(tour_id: int, db: Session = Depends(get_db)):
    """Получить детали 3D тура"""
    tour = db.query(Tour3D).filter(Tour3D.id == tour_id).first()
    
    if not tour:
        raise HTTPException(status_code=404, detail="Тур не найден")
    
    # Increment view count
    tour.views_count += 1
    db.commit()
    
    return tour

@router.post("/", response_model=TourResponse)
async def create_tour(tour: TourBase, university_id: int, db: Session = Depends(get_db)):
    """Создать новый 3D тур"""
    tour_data = tour.model_dump()
    tour_data["university_id"] = university_id
    db_tour = Tour3D(**tour_data)
    db.add(db_tour)
    db.commit()
    db.refresh(db_tour)
    return db_tour


