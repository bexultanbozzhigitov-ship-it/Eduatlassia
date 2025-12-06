from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import universities, programs, admissions, tours, international, comparison, ai_chat, auth, recommendations
from app.database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="DataHub ВУЗ-ов РК API",
    description="API для каталога университетов Республики Казахстан с AI-ассистентом",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(recommendations.router, prefix="/api/recommendations", tags=["Recommendations"])
app.include_router(universities.router, prefix="/api/universities", tags=["Universities"])
app.include_router(programs.router, prefix="/api/programs", tags=["Programs"])
app.include_router(admissions.router, prefix="/api/admissions", tags=["Admissions"])
app.include_router(tours.router, prefix="/api/tours", tags=["3D Tours"])
app.include_router(international.router, prefix="/api/international", tags=["International"])
app.include_router(comparison.router, prefix="/api/comparison", tags=["Comparison"])
app.include_router(ai_chat.router, prefix="/api/ai", tags=["AI Assistant"])

@app.get("/")
async def root():
    return {
        "message": "DataHub ВУЗ-ов РК API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}


