from sqlalchemy import Column, Integer, String, Text, Float, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class AcademicProgram(Base):
    __tablename__ = "academic_programs"
    
    id = Column(Integer, primary_key=True, index=True)
    university_id = Column(Integer, ForeignKey("universities.id"), nullable=False)
    
    # Program Info
    name = Column(String(255), nullable=False, index=True)
    name_kz = Column(String(255))
    name_en = Column(String(255))
    description = Column(Text)
    
    # Program Details
    degree_type = Column(String(100), index=True)  # Bachelor, Master, PhD
    duration_years = Column(Integer)
    language = Column(String(50))  # kz, ru, en
    
    # Faculty/Department
    faculty = Column(String(255))
    department = Column(String(255))
    
    # Academic Info
    credits = Column(Integer)
    courses = Column(JSON)  # List of courses
    curriculum = Column(JSON)
    
    # Admission
    tuition_fee = Column(Float)
    grants_available = Column(Integer)
    entry_requirements = Column(JSON)
    
    # Career
    career_prospects = Column(JSON)
    graduate_employment_rate = Column(Float)
    
    # Additional
    accreditation = Column(JSON)
    special_features = Column(JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    university = relationship("University", back_populates="programs")


