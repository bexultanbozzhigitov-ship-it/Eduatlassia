from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.admission import Admission
from pydantic import BaseModel
from datetime import date

router = APIRouter()

# Pydantic Schemas
class AdmissionBase(BaseModel):
    academic_year: str
    application_start_date: Optional[date] = None
    application_deadline: Optional[date] = None
    admission_office_email: Optional[str] = None
    admission_office_phone: Optional[str] = None
    admission_office_address: Optional[str] = None

class AdmissionResponse(AdmissionBase):
    id: int
    university_id: int
    requirements: Optional[dict] = None
    required_documents: Optional[dict] = None
    language_requirements: Optional[dict] = None
    application_process: Optional[dict] = None
    selection_criteria: Optional[dict] = None
    tuition_fees: Optional[dict] = None
    scholarships: Optional[dict] = None
    grants: Optional[dict] = None
    financial_aid: Optional[dict] = None
    faq: Optional[dict] = None
    
    class Config:
        from_attributes = True

@router.get("/", response_model=List[AdmissionResponse])
async def get_admissions(
    university_id: Optional[int] = None,
    academic_year: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Получить информацию о поступлении"""
    query = db.query(Admission)
    
    if university_id:
        query = query.filter(Admission.university_id == university_id)
    
    if academic_year:
        query = query.filter(Admission.academic_year == academic_year)
    
    admissions = query.all()
    return admissions

@router.get("/{admission_id}", response_model=AdmissionResponse)
async def get_admission(admission_id: int, db: Session = Depends(get_db)):
    """Получить детали о поступлении"""
    admission = db.query(Admission).filter(Admission.id == admission_id).first()
    
    if not admission:
        raise HTTPException(status_code=404, detail="Информация не найдена")
    
    return admission

@router.get("/{admission_id}/deadlines")
async def get_admission_deadlines(admission_id: int, db: Session = Depends(get_db)):
    """Получить сроки подачи заявлений"""
    admission = db.query(Admission).filter(Admission.id == admission_id).first()
    
    if not admission:
        raise HTTPException(status_code=404, detail="Информация не найдена")
    
    return {
        "application_start_date": admission.application_start_date,
        "application_deadline": admission.application_deadline,
        "exam_dates": admission.exam_dates
    }

@router.get("/{admission_id}/financial")
async def get_financial_info(admission_id: int, db: Session = Depends(get_db)):
    """Получить информацию о стипендиях и финансовой помощи"""
    admission = db.query(Admission).filter(Admission.id == admission_id).first()
    
    if not admission:
        raise HTTPException(status_code=404, detail="Информация не найдена")
    
    return {
        "tuition_fees": admission.tuition_fees,
        "scholarships": admission.scholarships,
        "grants": admission.grants,
        "financial_aid": admission.financial_aid
    }


