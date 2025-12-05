from sqlalchemy import Column, Integer, String, Text, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class InternationalPartnership(Base):
    __tablename__ = "international_partnerships"
    
    id = Column(Integer, primary_key=True, index=True)
    university_id = Column(Integer, ForeignKey("universities.id"), nullable=False)
    
    # Partner Info
    partner_university_name = Column(String(255), nullable=False)
    partner_country = Column(String(100), index=True)
    partner_website = Column(String(500))
    
    # Partnership Details
    partnership_type = Column(String(100))  # exchange, research, dual_degree
    description = Column(Text)
    
    # Programs
    exchange_programs = Column(JSON)
    dual_degree_programs = Column(JSON)
    research_collaboration = Column(JSON)
    
    # Student Info
    exchange_duration = Column(String(100))
    language_requirements = Column(JSON)
    application_process = Column(JSON)
    
    # Additional
    success_stories = Column(JSON)
    contact_info = Column(JSON)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    university = relationship("University", back_populates="partnerships")


