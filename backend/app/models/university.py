from sqlalchemy import Column, Integer, String, Text, Float, JSON, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class University(Base):
    __tablename__ = "universities"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), unique=True, nullable=False, index=True)
    name_kz = Column(String(255))
    name_en = Column(String(255))
    
    # About University
    description = Column(Text)
    mission = Column(Text)
    history = Column(Text)
    achievements = Column(JSON)  # List of achievements
    
    # Contact & Location
    city = Column(String(100), index=True)
    address = Column(String(500))
    website = Column(String(255))
    email = Column(String(255))
    phone = Column(String(50))
    
    # Stats
    student_count = Column(Integer)
    faculty_count = Column(Integer)
    founded_year = Column(Integer)
    ranking_national = Column(Integer)
    ranking_international = Column(Integer)
    
    # Images & Media
    logo_url = Column(String(500))
    cover_image_url = Column(String(500))
    images = Column(JSON)  # List of image URLs
    
    # Leadership
    rector = Column(String(255))
    leadership = Column(JSON)  # List of leadership team
    
    # Additional Info
    accreditation = Column(JSON)
    facilities = Column(JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    programs = relationship("AcademicProgram", back_populates="university")
    admissions = relationship("Admission", back_populates="university")
    tours = relationship("Tour3D", back_populates="university")
    partnerships = relationship("InternationalPartnership", back_populates="university")


