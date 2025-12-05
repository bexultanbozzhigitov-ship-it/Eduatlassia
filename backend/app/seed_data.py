"""
Скрипт для загрузки тестовых данных о университетах РК
"""
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.university import University
from app.models.program import AcademicProgram
from app.models.admission import Admission
from app.models.tour import Tour3D
from app.models.international import InternationalPartnership
from datetime import date

def seed_database():
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        # Проверка, есть ли уже данные
        if db.query(University).count() > 0:
            print("База данных уже содержит данные. Пропускаем...")
            return
        
        # 1. Назарбаев Университет
        nu = University(
            name="Назарбаев Университет",
            name_kz="Назарбаев Университеті",
            name_en="Nazarbayev University",
            description="Ведущий исследовательский университет международного уровня в Казахстане",
            mission="Трансформация высшего образования в Казахстане через исследования и инновации",
            history="Основан в 2010 году по инициативе Первого Президента РК",
            city="Астана",
            address="Кабанбай батыр, 53",
            website="https://nu.edu.kz",
            email="info@nu.edu.kz",
            phone="+7 7172 709090",
            student_count=4500,
            faculty_count=400,
            founded_year=2010,
            ranking_national=1,
            ranking_international=300,
            rector="Шигео Катсу",
            logo_url="/images/universities/nu_logo.png",
            cover_image_url="/images/universities/nu_cover.jpg"
        )
        db.add(nu)
        db.commit()
        
        # Программы для НУ
        nu_cs = AcademicProgram(
            university_id=nu.id,
            name="Компьютерные науки",
            name_en="Computer Science",
            description="Программа бакалавриата по компьютерным наукам с фокусом на AI и ML",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Английский",
            faculty="Школа инженерии и цифровых наук",
            department="Компьютерные науки",
            credits=240,
            tuition_fee=5000000,
            grants_available=50,
            graduate_employment_rate=95.0
        )
        db.add(nu_cs)
        
        # 2. КазНУ им. аль-Фараби
        kaznu = University(
            name="КазНУ им. аль-Фараби",
            name_kz="Әл-Фараби атындағы Қазақ Ұлттық университеті",
            name_en="Al-Farabi Kazakh National University",
            description="Крупнейший классический университет Казахстана",
            mission="Подготовка высококвалифицированных специалистов для науки и производства",
            history="Основан в 1934 году как первый национальный университет",
            city="Алматы",
            address="пр. аль-Фараби, 71",
            website="https://www.kaznu.kz",
            email="info@kaznu.kz",
            phone="+7 727 377 3333",
            student_count=22000,
            faculty_count=2500,
            founded_year=1934,
            ranking_national=2,
            ranking_international=500,
            rector="Туякбаев Жансеит Кожахметович",
            logo_url="/images/universities/kaznu_logo.png",
            cover_image_url="/images/universities/kaznu_cover.jpg"
        )
        db.add(kaznu)
        db.commit()
        
        # Программы для КазНУ
        kaznu_it = AcademicProgram(
            university_id=kaznu.id,
            name="Информационные технологии",
            name_kz="Ақпараттық технологиялар",
            description="Подготовка специалистов в области IT",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Русский, Казахский",
            faculty="Факультет информационных технологий",
            department="Информационные системы",
            credits=240,
            tuition_fee=1500000,
            grants_available=100,
            graduate_employment_rate=88.0
        )
        db.add(kaznu_it)
        
        # 3. КБТУ
        kbtu = University(
            name="Казахстанско-Британский Технический Университет",
            name_kz="Қазақстан-Британ техникалық университеті",
            name_en="Kazakh-British Technical University",
            description="Технический университет, реализующий британские образовательные программы",
            mission="Подготовка инженерных кадров по международным стандартам",
            history="Основан в 2001 году",
            city="Алматы",
            address="ул. Толе би, 59",
            website="https://kbtu.kz",
            email="info@kbtu.kz",
            phone="+7 727 272 6666",
            student_count=5000,
            faculty_count=350,
            founded_year=2001,
            ranking_national=5,
            rector="Искаков Берик",
            logo_url="/images/universities/kbtu_logo.png",
            cover_image_url="/images/universities/kbtu_cover.jpg"
        )
        db.add(kbtu)
        db.commit()
        
        # Программы для КБТУ
        kbtu_oil = AcademicProgram(
            university_id=kbtu.id,
            name="Нефтегазовое дело",
            name_en="Petroleum Engineering",
            description="Подготовка специалистов для нефтегазовой отрасли",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Английский",
            faculty="Факультет нефти и газа",
            department="Нефтяная инженерия",
            credits=240,
            tuition_fee=2500000,
            grants_available=30,
            graduate_employment_rate=92.0
        )
        db.add(kbtu_oil)
        
        # Admission для НУ
        nu_admission = Admission(
            university_id=nu.id,
            academic_year="2024-2025",
            application_start_date=date(2024, 6, 1),
            application_deadline=date(2024, 7, 15),
            admission_office_email="admissions@nu.edu.kz",
            admission_office_phone="+7 7172 709090"
        )
        db.add(nu_admission)
        
        # 3D Tour для НУ
        nu_tour = Tour3D(
            university_id=nu.id,
            name="Виртуальный тур по кампусу НУ",
            description="Познакомьтесь с современным кампусом университета",
            tour_type="panorama",
            tour_url="/tours/nu/campus.html",
            preview_image_url="/images/tours/nu_preview.jpg",
            duration_minutes=15
        )
        db.add(nu_tour)
        
        # Международное партнерство
        nu_mit = InternationalPartnership(
            university_id=nu.id,
            partner_university_name="Massachusetts Institute of Technology",
            partner_country="США",
            partner_website="https://www.mit.edu",
            partnership_type="research",
            description="Сотрудничество в области исследований и обмена"
        )
        db.add(nu_mit)
        
        db.commit()
        
        print("✅ Тестовые данные успешно загружены!")
        print(f"   - Университетов: {db.query(University).count()}")
        print(f"   - Программ: {db.query(AcademicProgram).count()}")
        print(f"   - Записей о поступлении: {db.query(Admission).count()}")
        print(f"   - 3D туров: {db.query(Tour3D).count()}")
        print(f"   - Партнерств: {db.query(InternationalPartnership).count()}")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()


