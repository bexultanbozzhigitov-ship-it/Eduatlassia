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
        
        # 4. МУИТ - Международный университет информационных технологий
        iitu = University(
            name="Международный университет информационных технологий",
            name_kz="Халықаралық ақпараттық технологиялар университеті",
            name_en="International University of Information Technologies",
            description="Ведущий IT-университет Казахстана, специализирующийся на информационных технологиях",
            mission="Подготовка высококвалифицированных IT-специалистов мирового уровня",
            history="Основан в 2009 году как специализированный IT-вуз",
            city="Алматы",
            address="ул. Манаса, 34/1",
            website="https://iitu.edu.kz",
            email="info@iitu.edu.kz",
            phone="+7 727 320 0000",
            student_count=3500,
            faculty_count=280,
            founded_year=2009,
            ranking_national=6,
            rector="Абдуллаев Канат",
            achievements=["Лучший IT-университет Казахстана", "Партнерство с ведущими IT-компаниями"],
            logo_url="/images/universities/iitu_logo.png"
        )
        db.add(iitu)
        db.commit()
        
        iitu_cs = AcademicProgram(
            university_id=iitu.id,
            name="Программная инженерия",
            name_en="Software Engineering",
            description="Подготовка разработчиков программного обеспечения",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Английский, Русский",
            faculty="Факультет информационных технологий",
            credits=240,
            tuition_fee=2000000,
            grants_available=80,
            graduate_employment_rate=96.0
        )
        db.add(iitu_cs)
        
        # 5. KIMEP University
        kimep = University(
            name="KIMEP University",
            name_kz="KIMEP Университеті",
            name_en="KIMEP University",
            description="Международный университет, специализирующийся на бизнесе, экономике и государственном управлении",
            mission="Подготовка лидеров для бизнеса и государственного сектора",
            history="Основан в 1992 году как первый частный университет в Центральной Азии",
            city="Алматы",
            address="пр. Абая, 4",
            website="https://www.kimep.kz",
            email="info@kimep.kz",
            phone="+7 727 270 4200",
            student_count=3000,
            faculty_count=200,
            founded_year=1992,
            ranking_national=7,
            rector="Чан Янг",
            achievements=["Аккредитация AACSB", "Международные программы MBA"],
            logo_url="/images/universities/kimep_logo.png"
        )
        db.add(kimep)
        db.commit()
        
        kimep_mba = AcademicProgram(
            university_id=kimep.id,
            name="Магистр делового администрирования (MBA)",
            name_en="Master of Business Administration",
            description="Международная программа MBA с аккредитацией AACSB",
            degree_type="Магистратура",
            duration_years=2,
            language="Английский",
            faculty="Бизнес-школа",
            credits=60,
            tuition_fee=8000000,
            grants_available=15,
            graduate_employment_rate=98.0
        )
        db.add(kimep_mba)
        
        # 6. Satbayev University
        satbayev = University(
            name="Satbayev University",
            name_kz="Сәтбаев Университеті",
            name_en="Satbayev University",
            description="Ведущий технический университет Казахстана в области инженерии и технологий",
            mission="Подготовка инженерных кадров для промышленности",
            history="Основан в 1934 году как Казахский горно-металлургический институт",
            city="Алматы",
            address="ул. Сатпаева, 22",
            website="https://satbayev.university",
            email="info@satbayev.university",
            phone="+7 727 292 5000",
            student_count=12000,
            faculty_count=800,
            founded_year=1934,
            ranking_national=8,
            rector="Исабеков Искандербек",
            achievements=["Ведущий технический вуз", "Сотрудничество с промышленными предприятиями"],
            logo_url="/images/universities/satbayev_logo.png"
        )
        db.add(satbayev)
        db.commit()
        
        satbayev_mining = AcademicProgram(
            university_id=satbayev.id,
            name="Горное дело",
            name_en="Mining Engineering",
            description="Подготовка инженеров для горнодобывающей промышленности",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Русский, Казахский",
            faculty="Горно-металлургический факультет",
            credits=240,
            tuition_fee=1800000,
            grants_available=120,
            graduate_employment_rate=90.0
        )
        db.add(satbayev_mining)
        
        # 7. Казахский национальный медицинский университет им. С.Д. Асфендиярова
        kaznmu = University(
            name="Казахский национальный медицинский университет им. С.Д. Асфендиярова",
            name_kz="С.Ж. Асфендияров атындағы Қазақ ұлттық медицина университеті",
            name_en="Asfendiyarov Kazakh National Medical University",
            description="Ведущий медицинский университет Казахстана",
            mission="Подготовка высококвалифицированных медицинских кадров",
            history="Основан в 1931 году как Алма-Атинский государственный медицинский институт",
            city="Алматы",
            address="ул. Толе би, 94",
            website="https://kaznmu.edu.kz",
            email="info@kaznmu.edu.kz",
            phone="+7 727 292 5000",
            student_count=8000,
            faculty_count=900,
            founded_year=1931,
            ranking_national=4,
            rector="Аканов Аян Аканович",
            achievements=["Ведущий медицинский вуз", "Международная аккредитация"],
            logo_url="/images/universities/kaznmu_logo.png"
        )
        db.add(kaznmu)
        db.commit()
        
        kaznmu_medicine = AcademicProgram(
            university_id=kaznmu.id,
            name="Лечебное дело",
            name_en="General Medicine",
            description="Подготовка врачей общей практики",
            degree_type="Специалитет",
            duration_years=6,
            language="Русский, Казахский, Английский",
            faculty="Медицинский факультет",
            credits=360,
            tuition_fee=2500000,
            grants_available=200,
            graduate_employment_rate=95.0
        )
        db.add(kaznmu_medicine)
        
        # 8. Казахский национальный педагогический университет им. Абая
        kaznpu = University(
            name="Казахский национальный педагогический университет им. Абая",
            name_kz="Абай атындағы Қазақ ұлттық педагогикалық университеті",
            name_en="Abai Kazakh National Pedagogical University",
            description="Ведущий педагогический университет Казахстана",
            mission="Подготовка высококвалифицированных педагогов и специалистов образования",
            history="Основан в 1928 году",
            city="Алматы",
            address="пр. Достык, 13",
            website="https://kaznpu.kz",
            email="info@kaznpu.kz",
            phone="+7 727 291 2000",
            student_count=15000,
            faculty_count=1000,
            founded_year=1928,
            ranking_national=9,
            rector="Бейсембеков Абдулла",
            achievements=["Ведущий педагогический вуз", "Подготовка учителей для школ"],
            logo_url="/images/universities/kaznpu_logo.png"
        )
        db.add(kaznpu)
        db.commit()
        
        # 9. Университет имени Сулеймана Демиреля (SDU)
        sdu = University(
            name="Университет имени Сулеймана Демиреля",
            name_kz="Сүлейман Демирел атындағы Университет",
            name_en="Suleyman Demirel University",
            description="Международный университет с программами на турецком и английском языках",
            mission="Подготовка специалистов с международным опытом",
            history="Основан в 1996 году",
            city="Алматы",
            address="ул. Абая, 1/1",
            website="https://sdu.edu.kz",
            email="info@sdu.edu.kz",
            phone="+7 727 307 9500",
            student_count=4000,
            faculty_count=300,
            founded_year=1996,
            ranking_national=10,
            rector="Ахметов Жанат",
            achievements=["Международные программы", "Партнерство с турецкими университетами"],
            logo_url="/images/universities/sdu_logo.png"
        )
        db.add(sdu)
        db.commit()
        
        sdu_business = AcademicProgram(
            university_id=sdu.id,
            name="Международный бизнес",
            name_en="International Business",
            description="Программа подготовки специалистов в области международного бизнеса",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Английский, Турецкий",
            faculty="Факультет бизнеса",
            credits=240,
            tuition_fee=2200000,
            grants_available=50,
            graduate_employment_rate=85.0
        )
        db.add(sdu_business)
        
        # 10. Казахский университет международных отношений и мировых языков им. Абылай хана
        kazumoy = University(
            name="Казахский университет международных отношений и мировых языков им. Абылай хана",
            name_kz="Абылай хан атындағы Қазақ халықаралық қатынастар және әлем тілдері университеті",
            name_en="Abylai Khan Kazakh University of International Relations and World Languages",
            description="Специализированный университет в области международных отношений и лингвистики",
            mission="Подготовка специалистов в области международных отношений и переводчиков",
            history="Основан в 1941 году",
            city="Алматы",
            address="ул. Муратбаева, 200",
            website="https://www.kazumo.kz",
            email="info@kazumo.kz",
            phone="+7 727 292 2000",
            student_count=6000,
            faculty_count=450,
            founded_year=1941,
            ranking_national=11,
            rector="Абдуллаева Жанар",
            achievements=["Ведущий вуз в области международных отношений", "Подготовка дипломатов"],
            logo_url="/images/universities/kazumo_logo.png"
        )
        db.add(kazumoy)
        db.commit()
        
        kazumoy_ir = AcademicProgram(
            university_id=kazumoy.id,
            name="Международные отношения",
            name_en="International Relations",
            description="Подготовка специалистов в области международных отношений и дипломатии",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Русский, Казахский, Английский",
            faculty="Факультет международных отношений",
            credits=240,
            tuition_fee=1800000,
            grants_available=80,
            graduate_employment_rate=88.0
        )
        db.add(kazumoy_ir)
        
        # 11. Казахский национальный аграрный исследовательский университет
        kaznaru = University(
            name="Казахский национальный аграрный исследовательский университет",
            name_kz="Қазақ ұлттық аграрлық зерттеу университеті",
            name_en="Kazakh National Agrarian Research University",
            description="Ведущий аграрный университет Казахстана",
            mission="Подготовка специалистов для сельского хозяйства и агропромышленности",
            history="Основан в 1930 году",
            city="Алматы",
            address="пр. Абая, 8",
            website="https://kaznaru.kz",
            email="info@kaznaru.kz",
            phone="+7 727 291 1000",
            student_count=7000,
            faculty_count=500,
            founded_year=1930,
            ranking_national=12,
            rector="Есполов Тлектес",
            achievements=["Ведущий аграрный вуз", "Исследования в области сельского хозяйства"],
            logo_url="/images/universities/kaznaru_logo.png"
        )
        db.add(kaznaru)
        db.commit()
        
        # 12. Казахская национальная академия искусств им. Т.К. Жургенова
        kaznai = University(
            name="Казахская национальная академия искусств им. Т.К. Жургенова",
            name_kz="Т.Қ. Жұргенов атындағы Қазақ ұлттық өнер академиясы",
            name_en="T.K. Zhurgenov Kazakh National Academy of Arts",
            description="Ведущий вуз в области искусства и культуры",
            mission="Подготовка деятелей искусства и культуры",
            history="Основан в 1955 году",
            city="Алматы",
            address="ул. Панфилова, 127",
            website="https://kaznai.kz",
            email="info@kaznai.kz",
            phone="+7 727 291 5000",
            student_count=2000,
            faculty_count=200,
            founded_year=1955,
            ranking_national=15,
            rector="Абдуллин Айдар",
            achievements=["Ведущий вуз в области искусства", "Подготовка актеров, режиссеров, музыкантов"],
            logo_url="/images/universities/kaznai_logo.png"
        )
        db.add(kaznai)
        db.commit()
        
        # 13. Казахский национальный университет искусств
        kaznui = University(
            name="Казахский национальный университет искусств",
            name_kz="Қазақ ұлттық өнер университеті",
            name_en="Kazakh National University of Arts",
            description="Университет, специализирующийся на различных видах искусства",
            mission="Развитие творческого потенциала студентов",
            history="Основан в 1998 году",
            city="Алматы",
            address="ул. Панфилова, 127",
            website="https://kaznui.kz",
            email="info@kaznui.kz",
            phone="+7 727 291 6000",
            student_count=1500,
            faculty_count=150,
            founded_year=1998,
            ranking_national=16,
            rector="Нургалиев Ерлан",
            achievements=["Подготовка художников, дизайнеров", "Международные выставки"],
            logo_url="/images/universities/kaznui_logo.png"
        )
        db.add(kaznui)
        db.commit()
        
        # 14. Казахский университет технологии и бизнеса
        kutb = University(
            name="Казахский университет технологии и бизнеса",
            name_kz="Қазақ технология және бизнес университеті",
            name_en="Kazakh University of Technology and Business",
            description="Университет, объединяющий технологии и бизнес-образование",
            mission="Подготовка специалистов на стыке технологий и бизнеса",
            history="Основан в 2000 году",
            city="Алматы",
            address="ул. Розыбакиева, 227",
            website="https://kutb.kz",
            email="info@kutb.kz",
            phone="+7 727 250 1000",
            student_count=3000,
            faculty_count=250,
            founded_year=2000,
            ranking_national=17,
            rector="Абдуллаев Нурлан",
            achievements=["Современные программы", "Партнерство с бизнесом"],
            logo_url="/images/universities/kutb_logo.png"
        )
        db.add(kutb)
        db.commit()
        
        # 15. Алматинский университет энергетики и связи
        aues = University(
            name="Алматинский университет энергетики и связи",
            name_kz="Алматы энергетика және байланыс университеті",
            name_en="Almaty University of Power Engineering and Telecommunications",
            description="Специализированный университет в области энергетики и телекоммуникаций",
            mission="Подготовка специалистов для энергетической и телекоммуникационной отраслей",
            history="Основан в 1975 году",
            city="Алматы",
            address="ул. Байтурсынова, 126",
            website="https://aues.kz",
            email="info@aues.kz",
            phone="+7 727 292 3000",
            student_count=5000,
            faculty_count=400,
            founded_year=1975,
            ranking_national=13,
            rector="Абдуллаев Кайрат",
            achievements=["Ведущий вуз в области энергетики", "Сотрудничество с энергокомпаниями"],
            logo_url="/images/universities/aues_logo.png"
        )
        db.add(aues)
        db.commit()
        
        aues_power = AcademicProgram(
            university_id=aues.id,
            name="Электроэнергетика",
            name_en="Power Engineering",
            description="Подготовка инженеров-энергетиков",
            degree_type="Бакалавриат",
            duration_years=4,
            language="Русский, Казахский",
            faculty="Энергетический факультет",
            credits=240,
            tuition_fee=1700000,
            grants_available=100,
            graduate_employment_rate=92.0
        )
        db.add(aues_power)
        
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


