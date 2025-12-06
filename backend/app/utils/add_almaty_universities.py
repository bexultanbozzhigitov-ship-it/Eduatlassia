"""
Скрипт для добавления университетов Алматы в базу данных
"""
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.university import University
from app.models.program import AcademicProgram

def add_almaty_universities():
    """Добавить университеты Алматы в базу данных"""
    db = SessionLocal()
    
    try:
        # Список университетов Алматы
        almaty_universities = [
            {
                "name": "Международный университет информационных технологий",
                "name_kz": "Халықаралық ақпараттық технологиялар университеті",
                "name_en": "International University of Information Technologies",
                "description": "Ведущий IT-университет Казахстана, специализирующийся на информационных технологиях",
                "mission": "Подготовка высококвалифицированных IT-специалистов мирового уровня",
                "history": "Основан в 2009 году как специализированный IT-вуз",
                "city": "Алматы",
                "address": "ул. Манаса, 34/1",
                "website": "https://iitu.edu.kz",
                "email": "info@iitu.edu.kz",
                "phone": "+7 727 320 0000",
                "student_count": 3500,
                "faculty_count": 280,
                "founded_year": 2009,
                "ranking_national": 6,
                "rector": "Абдуллаев Канат",
                "achievements": ["Лучший IT-университет Казахстана", "Партнерство с ведущими IT-компаниями"]
            },
            {
                "name": "KIMEP University",
                "name_kz": "KIMEP Университеті",
                "name_en": "KIMEP University",
                "description": "Международный университет, специализирующийся на бизнесе, экономике и государственном управлении",
                "mission": "Подготовка лидеров для бизнеса и государственного сектора",
                "history": "Основан в 1992 году как первый частный университет в Центральной Азии",
                "city": "Алматы",
                "address": "пр. Абая, 4",
                "website": "https://www.kimep.kz",
                "email": "info@kimep.kz",
                "phone": "+7 727 270 4200",
                "student_count": 3000,
                "faculty_count": 200,
                "founded_year": 1992,
                "ranking_national": 7,
                "rector": "Чан Янг",
                "achievements": ["Аккредитация AACSB", "Международные программы MBA"]
            },
            {
                "name": "Satbayev University",
                "name_kz": "Сәтбаев Университеті",
                "name_en": "Satbayev University",
                "description": "Ведущий технический университет Казахстана в области инженерии и технологий",
                "mission": "Подготовка инженерных кадров для промышленности",
                "history": "Основан в 1934 году как Казахский горно-металлургический институт",
                "city": "Алматы",
                "address": "ул. Сатпаева, 22",
                "website": "https://satbayev.university",
                "email": "info@satbayev.university",
                "phone": "+7 727 292 5000",
                "student_count": 12000,
                "faculty_count": 800,
                "founded_year": 1934,
                "ranking_national": 8,
                "rector": "Исабеков Искандербек",
                "achievements": ["Ведущий технический вуз", "Сотрудничество с промышленными предприятиями"]
            },
            {
                "name": "Казахский национальный медицинский университет им. С.Д. Асфендиярова",
                "name_kz": "С.Ж. Асфендияров атындағы Қазақ ұлттық медицина университеті",
                "name_en": "Asfendiyarov Kazakh National Medical University",
                "description": "Ведущий медицинский университет Казахстана",
                "mission": "Подготовка высококвалифицированных медицинских кадров",
                "history": "Основан в 1931 году как Алма-Атинский государственный медицинский институт",
                "city": "Алматы",
                "address": "ул. Толе би, 94",
                "website": "https://kaznmu.edu.kz",
                "email": "info@kaznmu.edu.kz",
                "phone": "+7 727 292 5000",
                "student_count": 8000,
                "faculty_count": 900,
                "founded_year": 1931,
                "ranking_national": 4,
                "rector": "Аканов Аян Аканович",
                "achievements": ["Ведущий медицинский вуз", "Международная аккредитация"]
            },
            {
                "name": "Казахский национальный педагогический университет им. Абая",
                "name_kz": "Абай атындағы Қазақ ұлттық педагогикалық университеті",
                "name_en": "Abai Kazakh National Pedagogical University",
                "description": "Ведущий педагогический университет Казахстана",
                "mission": "Подготовка высококвалифицированных педагогов и специалистов образования",
                "history": "Основан в 1928 году",
                "city": "Алматы",
                "address": "пр. Достык, 13",
                "website": "https://kaznpu.kz",
                "email": "info@kaznpu.kz",
                "phone": "+7 727 291 2000",
                "student_count": 15000,
                "faculty_count": 1000,
                "founded_year": 1928,
                "ranking_national": 9,
                "rector": "Бейсембеков Абдулла",
                "achievements": ["Ведущий педагогический вуз", "Подготовка учителей для школ"]
            },
            {
                "name": "Университет имени Сулеймана Демиреля",
                "name_kz": "Сүлейман Демирел атындағы Университет",
                "name_en": "Suleyman Demirel University",
                "description": "Международный университет с программами на турецком и английском языках",
                "mission": "Подготовка специалистов с международным опытом",
                "history": "Основан в 1996 году",
                "city": "Алматы",
                "address": "ул. Абая, 1/1",
                "website": "https://sdu.edu.kz",
                "email": "info@sdu.edu.kz",
                "phone": "+7 727 307 9500",
                "student_count": 4000,
                "faculty_count": 300,
                "founded_year": 1996,
                "ranking_national": 10,
                "rector": "Ахметов Жанат",
                "achievements": ["Международные программы", "Партнерство с турецкими университетами"]
            },
            {
                "name": "Казахский университет международных отношений и мировых языков им. Абылай хана",
                "name_kz": "Абылай хан атындағы Қазақ халықаралық қатынастар және әлем тілдері университеті",
                "name_en": "Abylai Khan Kazakh University of International Relations and World Languages",
                "description": "Специализированный университет в области международных отношений и лингвистики",
                "mission": "Подготовка специалистов в области международных отношений и переводчиков",
                "history": "Основан в 1941 году",
                "city": "Алматы",
                "address": "ул. Муратбаева, 200",
                "website": "https://www.kazumo.kz",
                "email": "info@kazumo.kz",
                "phone": "+7 727 292 2000",
                "student_count": 6000,
                "faculty_count": 450,
                "founded_year": 1941,
                "ranking_national": 11,
                "rector": "Абдуллаева Жанар",
                "achievements": ["Ведущий вуз в области международных отношений", "Подготовка дипломатов"]
            },
            {
                "name": "Алматинский университет энергетики и связи",
                "name_kz": "Алматы энергетика және байланыс университеті",
                "name_en": "Almaty University of Power Engineering and Telecommunications",
                "description": "Специализированный университет в области энергетики и телекоммуникаций",
                "mission": "Подготовка специалистов для энергетической и телекоммуникационной отраслей",
                "history": "Основан в 1975 году",
                "city": "Алматы",
                "address": "ул. Байтурсынова, 126",
                "website": "https://aues.kz",
                "email": "info@aues.kz",
                "phone": "+7 727 292 3000",
                "student_count": 5000,
                "faculty_count": 400,
                "founded_year": 1975,
                "ranking_national": 13,
                "rector": "Абдуллаев Кайрат",
                "achievements": ["Ведущий вуз в области энергетики", "Сотрудничество с энергокомпаниями"]
            }
        ]
        
        added_count = 0
        skipped_count = 0
        
        for uni_data in almaty_universities:
            # Проверяем, существует ли уже такой университет
            existing = db.query(University).filter(University.name == uni_data["name"]).first()
            if existing:
                print(f"⏭️  Пропущен: {uni_data['name']} (уже существует)")
                skipped_count += 1
                continue
            
            # Создаем университет
            university = University(**uni_data)
            db.add(university)
            db.flush()  # Получаем ID
            
            # Добавляем программы для некоторых университетов
            if "МУИТ" in uni_data["name"] or "Международный университет информационных технологий" in uni_data["name"]:
                program = AcademicProgram(
                    university_id=university.id,
                    name="Программная инженерия",
                    name_en="Software Engineering",
                    description="Подготовка разработчиков программного обеспечения",
                    degree_type="Бакалавриат",
                    duration_years=4,
                    language="Английский, Русский",
                    faculty="Факультет информационных технологий",
                    credits=240,
                    tuition_fee=2000000,
                    grants_available=80
                )
                db.add(program)
            
            elif "KIMEP" in uni_data["name"]:
                program = AcademicProgram(
                    university_id=university.id,
                    name="Магистр делового администрирования (MBA)",
                    name_en="Master of Business Administration",
                    description="Международная программа MBA с аккредитацией AACSB",
                    degree_type="Магистратура",
                    duration_years=2,
                    language="Английский",
                    faculty="Бизнес-школа",
                    credits=60,
                    tuition_fee=8000000,
                    grants_available=15
                )
                db.add(program)
            
            elif "Satbayev" in uni_data["name"]:
                program = AcademicProgram(
                    university_id=university.id,
                    name="Горное дело",
                    name_en="Mining Engineering",
                    description="Подготовка инженеров для горнодобывающей промышленности",
                    degree_type="Бакалавриат",
                    duration_years=4,
                    language="Русский, Казахский",
                    faculty="Горно-металлургический факультет",
                    credits=240,
                    tuition_fee=1800000,
                    grants_available=120
                )
                db.add(program)
            
            elif "медицинский" in uni_data["name"].lower():
                program = AcademicProgram(
                    university_id=university.id,
                    name="Лечебное дело",
                    name_en="General Medicine",
                    description="Подготовка врачей общей практики",
                    degree_type="Специалитет",
                    duration_years=6,
                    language="Русский, Казахский, Английский",
                    faculty="Медицинский факультет",
                    credits=360,
                    tuition_fee=2500000,
                    grants_available=200
                )
                db.add(program)
            
            elif "энергетики" in uni_data["name"].lower():
                program = AcademicProgram(
                    university_id=university.id,
                    name="Электроэнергетика",
                    name_en="Power Engineering",
                    description="Подготовка инженеров-энергетиков",
                    degree_type="Бакалавриат",
                    duration_years=4,
                    language="Русский, Казахский",
                    faculty="Энергетический факультет",
                    credits=240,
                    tuition_fee=1700000,
                    grants_available=100
                )
                db.add(program)
            
            print(f"✅ Добавлен: {uni_data['name']}")
            added_count += 1
        
        db.commit()
        
        print(f"\n🎉 Готово!")
        print(f"   ✅ Добавлено университетов: {added_count}")
        print(f"   ⏭️  Пропущено (уже есть): {skipped_count}")
        print(f"   📊 Всего университетов в базе: {db.query(University).count()}")
        print(f"   📚 Всего программ: {db.query(AcademicProgram).count()}")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        db.rollback()
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    add_almaty_universities()

