from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.international import InternationalPartnership
from pydantic import BaseModel

router = APIRouter()

# Pydantic Schemas
class PartnershipBase(BaseModel):
    partner_university_name: str
    partner_country: Optional[str] = None
    partner_website: Optional[str] = None
    partnership_type: Optional[str] = None
    description: Optional[str] = None
    exchange_duration: Optional[str] = None

class PartnershipResponse(PartnershipBase):
    id: int
    university_id: int
    exchange_programs: Optional[dict] = None
    dual_degree_programs: Optional[dict] = None
    research_collaboration: Optional[dict] = None
    language_requirements: Optional[dict] = None
    application_process: Optional[dict] = None
    success_stories: Optional[dict] = None
    contact_info: Optional[dict] = None
    
    class Config:
        from_attributes = True

@router.get("/", response_model=List[PartnershipResponse])
async def get_partnerships(
    university_id: Optional[int] = None,
    partner_country: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Получить список международных партнерств"""
    query = db.query(InternationalPartnership)
    
    if university_id:
        query = query.filter(InternationalPartnership.university_id == university_id)
    
    if partner_country:
        query = query.filter(InternationalPartnership.partner_country == partner_country)
    
    partnerships = query.all()
    return partnerships

@router.get("/{partnership_id}", response_model=PartnershipResponse)
async def get_partnership(partnership_id: int, db: Session = Depends(get_db)):
    """Получить детали партнерства"""
    partnership = db.query(InternationalPartnership).filter(
        InternationalPartnership.id == partnership_id
    ).first()
    
    if not partnership:
        raise HTTPException(status_code=404, detail="Партнерство не найдено")
    
    return partnership

@router.get("/countries/list")
async def get_partner_countries(db: Session = Depends(get_db)):
    """Получить список стран-партнеров"""
    countries = db.query(InternationalPartnership.partner_country).distinct().all()
    return [country[0] for country in countries if country[0]]


