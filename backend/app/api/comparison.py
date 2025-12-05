from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.university import University
from app.models.program import AcademicProgram
from pydantic import BaseModel

router = APIRouter()

class ComparisonResponse(BaseModel):
    universities: List[dict]
    comparison: dict

@router.post("/universities")
async def compare_universities(
    university_ids: List[int],
    db: Session = Depends(get_db)
):
    """Сравнить несколько университетов"""
    if len(university_ids) < 2:
        raise HTTPException(status_code=400, detail="Необходимо минимум 2 университета для сравнения")
    
    if len(university_ids) > 5:
        raise HTTPException(status_code=400, detail="Максимум 5 университетов для сравнения")
    
    universities = db.query(University).filter(University.id.in_(university_ids)).all()
    
    if len(universities) != len(university_ids):
        raise HTTPException(status_code=404, detail="Один или несколько университетов не найдены")
    
    # Prepare comparison data
    comparison = {
        "student_count": {},
        "faculty_count": {},
        "founded_year": {},
        "ranking_national": {},
        "programs_count": {},
        "tuition_fees": {},
        "city": {}
    }
    
    universities_data = []
    
    for uni in universities:
        uni_data = {
            "id": uni.id,
            "name": uni.name,
            "logo_url": uni.logo_url,
            "city": uni.city,
            "student_count": uni.student_count,
            "faculty_count": uni.faculty_count,
            "founded_year": uni.founded_year,
            "ranking_national": uni.ranking_national,
            "programs_count": len(uni.programs) if uni.programs else 0,
            "website": uni.website
        }
        universities_data.append(uni_data)
        
        # Add to comparison
        comparison["student_count"][uni.name] = uni.student_count
        comparison["faculty_count"][uni.name] = uni.faculty_count
        comparison["founded_year"][uni.name] = uni.founded_year
        comparison["ranking_national"][uni.name] = uni.ranking_national
        comparison["programs_count"][uni.name] = len(uni.programs) if uni.programs else 0
        comparison["city"][uni.name] = uni.city
    
    return {
        "universities": universities_data,
        "comparison": comparison
    }

@router.post("/programs")
async def compare_programs(
    program_ids: List[int],
    db: Session = Depends(get_db)
):
    """Сравнить несколько академических программ"""
    if len(program_ids) < 2:
        raise HTTPException(status_code=400, detail="Необходимо минимум 2 программы для сравнения")
    
    if len(program_ids) > 5:
        raise HTTPException(status_code=400, detail="Максимум 5 программ для сравнения")
    
    programs = db.query(AcademicProgram).filter(AcademicProgram.id.in_(program_ids)).all()
    
    if len(programs) != len(program_ids):
        raise HTTPException(status_code=404, detail="Одна или несколько программ не найдены")
    
    # Prepare comparison data
    comparison = {
        "degree_type": {},
        "duration_years": {},
        "tuition_fee": {},
        "credits": {},
        "language": {},
        "grants_available": {}
    }
    
    programs_data = []
    
    for prog in programs:
        prog_data = {
            "id": prog.id,
            "name": prog.name,
            "university_id": prog.university_id,
            "university_name": prog.university.name if prog.university else None,
            "degree_type": prog.degree_type,
            "duration_years": prog.duration_years,
            "tuition_fee": prog.tuition_fee,
            "credits": prog.credits,
            "language": prog.language,
            "grants_available": prog.grants_available
        }
        programs_data.append(prog_data)
        
        # Add to comparison
        comparison["degree_type"][prog.name] = prog.degree_type
        comparison["duration_years"][prog.name] = prog.duration_years
        comparison["tuition_fee"][prog.name] = prog.tuition_fee
        comparison["credits"][prog.name] = prog.credits
        comparison["language"][prog.name] = prog.language
        comparison["grants_available"][prog.name] = prog.grants_available
    
    return {
        "programs": programs_data,
        "comparison": comparison
    }


