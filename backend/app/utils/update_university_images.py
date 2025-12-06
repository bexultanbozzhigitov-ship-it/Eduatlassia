"""
Скрипт для обновления изображений университетов
"""
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.university import University

def update_university_images():
    """Обновить ссылки на изображения университетов"""
    db = SessionLocal()
    
    try:
        # Маппинг названий университетов к файлам изображений
        image_mapping = {
            "Satbayev University": "/universities/satbayev.webp",
            "Сәтбаев Университеті": "/universities/satbayev.webp",
            "KIMEP University": "/universities/kimep.jpg",
            "KIMEP Университеті": "/universities/kimep.jpg",
            "Международный университет информационных технологий": "/universities/iitu.jpg",
            "Халықаралық ақпараттық технологиялар университеті": "/universities/iitu.jpg",
            "International University of Information Technologies": "/universities/iitu.jpg",
        }
        
        updated_count = 0
        
        for uni in db.query(University).all():
            # Проверяем все варианты названий
            image_url = None
            for name_variant, img_path in image_mapping.items():
                if name_variant in uni.name or (uni.name_kz and name_variant in uni.name_kz) or (uni.name_en and name_variant in uni.name_en):
                    image_url = img_path
                    break
            
            if image_url:
                uni.logo_url = image_url
                uni.cover_image_url = image_url
                print(f"✅ Обновлен: {uni.name} -> {image_url}")
                updated_count += 1
            else:
                # Для остальных университетов можно установить дефолтное изображение
                if not uni.logo_url:
                    uni.logo_url = "/universities/default.png"
        
        db.commit()
        
        print(f"\n🎉 Готово! Обновлено изображений: {updated_count}")
        
    except Exception as e:
        print(f"❌ Ошибка: {e}")
        db.rollback()
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    update_university_images()

