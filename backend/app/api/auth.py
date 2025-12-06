from datetime import datetime, timedelta
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
import jwt
import secrets

from app.database import get_db
from app.models.user import User
from app.core.config import settings

router = APIRouter()
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT settings
SECRET_KEY = getattr(settings, 'SECRET_KEY', secrets.token_urlsafe(32))
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_DAYS = 30

# ============== Pydantic Schemas ==============

class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    phone: Optional[str] = None
    city: Optional[str] = None
    birth_date: Optional[str] = None
    
    # Образование
    current_education: Optional[str] = None
    graduation_year: Optional[int] = None
    school_name: Optional[str] = None
    gpa: Optional[str] = None
    ent_score: Optional[int] = None
    
    # Интересы и умения
    skills: Optional[List[str]] = None
    interests: Optional[List[str]] = None
    subjects: Optional[List[str]] = None
    languages: Optional[List[str]] = None
    
    # Предпочтения
    preferred_degree: Optional[str] = None
    preferred_city: Optional[str] = None
    preferred_language: Optional[str] = None
    max_tuition: Optional[int] = None
    scholarship_needed: Optional[bool] = None
    dormitory_needed: Optional[bool] = None
    
    # Карьера
    career_goals: Optional[str] = None
    dream_profession: Optional[str] = None
    about_me: Optional[str] = None
    achievements: Optional[List[str]] = None

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    avatar_url: Optional[str]
    phone: Optional[str]
    city: Optional[str]
    birth_date: Optional[str]
    current_education: Optional[str]
    graduation_year: Optional[int]
    school_name: Optional[str]
    gpa: Optional[str]
    ent_score: Optional[int]
    skills: Optional[List[str]]
    interests: Optional[List[str]]
    subjects: Optional[List[str]]
    languages: Optional[List[str]]
    preferred_degree: Optional[str]
    preferred_city: Optional[str]
    preferred_language: Optional[str]
    max_tuition: Optional[int]
    scholarship_needed: Optional[bool]
    dormitory_needed: Optional[bool]
    career_goals: Optional[str]
    dream_profession: Optional[str]
    about_me: Optional[str]
    achievements: Optional[List[str]]
    is_verified: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# ============== Helper Functions ==============

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(days=ACCESS_TOKEN_EXPIRE_DAYS))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Токен истёк")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Неверный токен")

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    token = credentials.credentials
    payload = decode_token(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="Неверный токен")
    
    user = db.query(User).filter(User.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="Пользователь не найден")
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Аккаунт деактивирован")
    
    return user

# ============== Routes ==============

@router.post("/register", response_model=Token)
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Регистрация нового пользователя"""
    # Проверяем существует ли пользователь
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Пользователь с таким email уже существует"
        )
    
    # Создаём пользователя
    hashed_password = get_password_hash(user_data.password)
    new_user = User(
        email=user_data.email,
        hashed_password=hashed_password,
        full_name=user_data.full_name,
        skills=[],
        interests=[],
        subjects=[],
        languages=[],
        achievements=[]
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # Создаём токен
    access_token = create_access_token(data={"sub": str(new_user.id)})
    return Token(access_token=access_token)

@router.post("/login", response_model=Token)
async def login(user_data: UserLogin, db: Session = Depends(get_db)):
    """Вход в систему"""
    user = db.query(User).filter(User.email == user_data.email).first()
    
    if not user or not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(
            status_code=401,
            detail="Неверный email или пароль"
        )
    
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Аккаунт деактивирован")
    
    access_token = create_access_token(data={"sub": str(user.id)})
    return Token(access_token=access_token)

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """Получить данные текущего пользователя"""
    return current_user

@router.put("/profile", response_model=UserResponse)
async def update_profile(
    profile_data: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Обновить профиль пользователя"""
    update_data = profile_data.model_dump(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(current_user, field, value)
    
    db.commit()
    db.refresh(current_user)
    return current_user

@router.get("/profile/completeness")
async def get_profile_completeness(current_user: User = Depends(get_current_user)):
    """Получить процент заполненности профиля"""
    fields_to_check = [
        'full_name', 'phone', 'city', 'birth_date',
        'current_education', 'graduation_year', 'school_name', 'gpa', 'ent_score',
        'skills', 'interests', 'subjects', 'languages',
        'preferred_degree', 'preferred_city', 'preferred_language',
        'career_goals', 'dream_profession', 'about_me'
    ]
    
    filled = 0
    details = {}
    
    for field in fields_to_check:
        value = getattr(current_user, field, None)
        is_filled = bool(value) if not isinstance(value, list) else len(value) > 0
        details[field] = is_filled
        if is_filled:
            filled += 1
    
    percentage = int((filled / len(fields_to_check)) * 100)
    
    return {
        "percentage": percentage,
        "filled": filled,
        "total": len(fields_to_check),
        "details": details
    }

