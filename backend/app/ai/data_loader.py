try:
    from langchain.docstore.document import Document
    LANGCHAIN_AVAILABLE = True
except ImportError:
    LANGCHAIN_AVAILABLE = False
    Document = None

from sqlalchemy.orm import Session
from app.models.university import University
from app.models.program import AcademicProgram
from app.ai.embeddings import university_embeddings
import json

class UniversityDataLoader:
    @staticmethod
    def university_to_document(university: University) -> Document:
        """Конвертировать университет в Document для векторизации"""
        content = f"""
        Университет: {university.name}
        Город: {university.city}
        
        Описание: {university.description or 'Не указано'}
        
        Миссия: {university.mission or 'Не указана'}
        
        История: {university.history or 'Не указана'}
        
        Основан в: {university.founded_year or 'Не указан'}
        
        Количество студентов: {university.student_count or 'Не указано'}
        Количество преподавателей: {university.faculty_count or 'Не указано'}
        
        Национальный рейтинг: {university.ranking_national or 'Не указан'}
        
        Ректор: {university.rector or 'Не указан'}
        
        Адрес: {university.address or 'Не указан'}
        Сайт: {university.website or 'Не указан'}
        Email: {university.email or 'Не указан'}
        Телефон: {university.phone or 'Не указан'}
        """
        
        metadata = {
            "university_id": university.id,
            "university_name": university.name,
            "city": university.city,
            "type": "university"
        }
        
        return Document(page_content=content, metadata=metadata)
    
    @staticmethod
    def program_to_document(program: AcademicProgram) -> Document:
        """Конвертировать программу в Document для векторизации"""
        university_name = program.university.name if program.university else "Не указан"
        
        content = f"""
        Программа: {program.name}
        Университет: {university_name}
        
        Описание: {program.description or 'Не указано'}
        
        Степень: {program.degree_type or 'Не указана'}
        Продолжительность: {program.duration_years or 'Не указана'} лет
        Язык обучения: {program.language or 'Не указан'}
        
        Факультет: {program.faculty or 'Не указан'}
        Кафедра: {program.department or 'Не указан'}
        
        Кредиты: {program.credits or 'Не указано'}
        Стоимость обучения: {program.tuition_fee or 'Не указана'} тенге
        Количество грантов: {program.grants_available or 'Не указано'}
        
        Уровень занятости выпускников: {program.graduate_employment_rate or 'Не указан'}%
        """
        
        metadata = {
            "program_id": program.id,
            "program_name": program.name,
            "university_id": program.university_id,
            "university_name": university_name,
            "degree_type": program.degree_type,
            "type": "program"
        }
        
        return Document(page_content=content, metadata=metadata)
    
    @staticmethod
    def load_universities_to_vectorstore(db: Session):
        """Загрузить все университеты в векторное хранилище"""
        universities = db.query(University).all()
        documents = [UniversityDataLoader.university_to_document(uni) for uni in universities]
        
        if documents:
            university_embeddings.create_vectorstore(documents)
            return len(documents)
        return 0
    
    @staticmethod
    def load_programs_to_vectorstore(db: Session):
        """Загрузить все программы в векторное хранилище"""
        programs = db.query(AcademicProgram).all()
        documents = [UniversityDataLoader.program_to_document(prog) for prog in programs]
        
        if documents:
            university_embeddings.add_documents(documents)
            return len(documents)
        return 0
    
    @staticmethod
    def load_all_data_to_vectorstore(db: Session):
        """Загрузить все данные в векторное хранилище"""
        uni_count = UniversityDataLoader.load_universities_to_vectorstore(db)
        prog_count = UniversityDataLoader.load_programs_to_vectorstore(db)
        
        return {
            "universities_loaded": uni_count,
            "programs_loaded": prog_count,
            "total": uni_count + prog_count
        }


