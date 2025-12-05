from sqlalchemy import Column, Integer, String, Text, Date, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Admission(Base):
    __tablename__ = "admissions"
    
    id = Column(Integer, primary_key=True, index=True)
    university_id = Column(Integer, ForeignKey("universities.id"), nullable=False)
    
    # Academic Year
    academic_year = Column(String(20), nullable=False)
    
    # Deadlines
    application_start_date = Column(Date)
    application_deadline = Column(Date)
    exam_dates = Column(JSON)
    
    # Requirements
    requirements = Column(JSON)  # General requirements
    required_documents = Column(JSON)
    language_requirements = Column(JSON)
    
    # Process
    application_process = Column(JSON)
    selection_criteria = Column(JSON)
    
    # Financial
    tuition_fees = Column(JSON)  # By program type
    scholarships = Column(JSON)
    grants = Column(JSON)
    financial_aid = Column(JSON)
    
    # Contact
    admission_office_email = Column(String(255))
    admission_office_phone = Column(String(50))
    admission_office_address = Column(String(500))
    
    # Additional
    faq = Column(JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    university = relationship("University", back_populates="admissions")


