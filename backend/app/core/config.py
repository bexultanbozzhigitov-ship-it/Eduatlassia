from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    # Database - SQLite by default for easy local development
    DATABASE_URL: str = "sqlite:///./eduatlassia.db"
    
    # Security
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Google Gemini AI
    GEMINI_API_KEY: str = "AIzaSyAaXRWPNmyNQCeVBVYpdI4TNgNeCQVbvdY"
    
    # ChromaDB
    CHROMA_PERSIST_DIRECTORY: str = "./chroma_db"
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:8000",
    ]
    
    # AI Settings
    AI_MODEL: str = "gemini-2.0-flash"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()


