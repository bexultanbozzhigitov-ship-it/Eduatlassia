from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.program import AcademicProgram
from pydantic import BaseModel

router = APIRouter()

# Pydantic Schemas
class ProgramBase(BaseModel):
    name: str
    name_kz: Optional[str] = None
    name_en: Optional[str] = None
    description: Optional[str] = None
    degree_type: Optional[str] = None
    duration_years: Optional[int] = None
    language: Optional[str] = None
    faculty: Optional[str] = None
    department: Optional[str] = None
    credits: Optional[int] = None
    tuition_fee: Optional[float] = None
    grants_available: Optional[int] = None

class ProgramResponse(ProgramBase):
    id: int
    university_id: int
    courses: Optional[dict] = None
    curriculum: Optional[dict] = None
    entry_requirements: Optional[dict] = None
    career_prospects: Optional[dict] = None
    
    class Config:
        from_attributes = True

@router.get("/", response_model=List[ProgramResponse])
async def get_programs(
    skip: int = 0,
    limit: int = 100,
    university_id: Optional[int] = None,
    degree_type: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Получить список академических программ"""
    query = db.query(AcademicProgram)
    
    if university_id:
        query = query.filter(AcademicProgram.university_id == university_id)
    
    if degree_type:
        query = query.filter(AcademicProgram.degree_type == degree_type)
    
    programs = query.offset(skip).limit(limit).all()
    return programs

@router.get("/{program_id}", response_model=ProgramResponse)
async def get_program(program_id: int, db: Session = Depends(get_db)):
    """Получить информацию о конкретной программе"""
    program = db.query(AcademicProgram).filter(AcademicProgram.id == program_id).first()
    
    if not program:
        raise HTTPException(status_code=404, detail="Программа не найдена")
    
    return program

@router.post("/", response_model=ProgramResponse)
async def create_program(program: ProgramBase, university_id: int, db: Session = Depends(get_db)):
    """Создать новую программу"""
    program_data = program.model_dump()
    program_data["university_id"] = university_id
    db_program = AcademicProgram(**program_data)
    db.add(db_program)
    db.commit()
    db.refresh(db_program)
    return db_program

@router.get("/search/")
async def search_programs(
    query: str,
    db: Session = Depends(get_db)
):
    """Поиск программ по названию или описанию"""
    programs = db.query(AcademicProgram).filter(
        (AcademicProgram.name.ilike(f"%{query}%")) |
        (AcademicProgram.description.ilike(f"%{query}%"))
    ).all()
    
    return programs


