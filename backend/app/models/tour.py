from sqlalchemy import Column, Integer, String, Text, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class Tour3D(Base):
    __tablename__ = "tours_3d"
    
    id = Column(Integer, primary_key=True, index=True)
    university_id = Column(Integer, ForeignKey("universities.id"), nullable=False)
    
    # Tour Info
    name = Column(String(255), nullable=False)
    description = Column(Text)
    
    # Tour Data
    tour_type = Column(String(50))  # panorama, 3d_model, video_tour
    tour_url = Column(String(500))  # URL to 3D tour or model
    preview_image_url = Column(String(500))
    
    # Locations/Scenes
    scenes = Column(JSON)  # List of scenes/locations in the tour
    hotspots = Column(JSON)  # Interactive points
    
    # Additional
    duration_minutes = Column(Integer)
    views_count = Column(Integer, default=0)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    university = relationship("University", back_populates="tours")


