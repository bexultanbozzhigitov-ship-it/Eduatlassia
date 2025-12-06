"""
Gemini AI Assistant for EduAtlassia
"""
import google.generativeai as genai
from app.core.config import settings

# Configure Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)

# System prompt for the AI
SYSTEM_PROMPT = """Ты - AI-ассистент EduAtlassia, помогающий абитуриентам выбрать университет в Казахстане.

Твои задачи:
1. Рекомендовать университеты на основе интересов, навыков и целей студента
2. Предоставлять информацию о программах, стоимости обучения, грантах
3. Сравнивать университеты по различным критериям
4. Отвечать на вопросы о поступлении

Основные университеты Казахстана:
- Назарбаев Университет (Астана) - топовый исследовательский университет, английский язык
- КазНУ им. аль-Фараби (Алматы) - крупнейший национальный университет
- КБТУ (Алматы) - технический университет, сильное IT
- KIMEP (Алматы) - бизнес и экономика, международные программы
- ЕНУ им. Гумилёва (Астана) - национальный университет
- Satbayev University (Алматы) - инженерия и технологии
- SDU (Алматы) - Suleyman Demirel University
- МУИТ (Алматы) - IT специализация
- Astana IT University - современные IT программы
- Медицинские университеты: КазНМУ, Астана Мед

Отвечай на русском языке, дружелюбно и информативно.
Используй эмодзи для лучшего восприятия.
Структурируй ответы с заголовками и списками."""


class GeminiAssistant:
    def __init__(self):
        self.model = genai.GenerativeModel(
            model_name=settings.AI_MODEL,
            system_instruction=SYSTEM_PROMPT
        )
        self.chat_sessions = {}
    
    def chat(self, message: str, session_id: str = None) -> dict:
        """Отправить сообщение в чат"""
        try:
            # Создаем или получаем сессию чата
            if session_id and session_id in self.chat_sessions:
                chat = self.chat_sessions[session_id]
            else:
                chat = self.model.start_chat(history=[])
                if session_id:
                    self.chat_sessions[session_id] = chat
            
            # Отправляем сообщение
            response = chat.send_message(message)
            
            return {
                "answer": response.text,
                "source_documents": [],
                "session_id": session_id
            }
        except Exception as e:
            return {
                "answer": f"Произошла ошибка при обработке запроса: {str(e)}",
                "source_documents": [],
                "session_id": session_id
            }
    
    def get_recommendations(self, user_profile: dict) -> dict:
        """Получить рекомендации университетов на основе профиля"""
        # Формируем промпт
        prompt_parts = ["Порекомендуй университеты для абитуриента с профилем:\n"]
        
        if user_profile.get('skills'):
            skills = user_profile['skills']
            if isinstance(skills, list):
                skills = ', '.join(skills)
            prompt_parts.append(f"Навыки: {skills}")
        
        if user_profile.get('interests'):
            interests = user_profile['interests']
            if isinstance(interests, list):
                interests = ', '.join(interests)
            prompt_parts.append(f"Интересы: {interests}")
        
        if user_profile.get('subjects'):
            subjects = user_profile['subjects']
            if isinstance(subjects, list):
                subjects = ', '.join(subjects)
            prompt_parts.append(f"Любимые предметы: {subjects}")
        
        if user_profile.get('city'):
            prompt_parts.append(f"Город: {user_profile['city']}")
        
        if user_profile.get('preferred_city'):
            prompt_parts.append(f"Хочет учиться в: {user_profile['preferred_city']}")
        
        if user_profile.get('preferred_degree'):
            prompt_parts.append(f"Степень: {user_profile['preferred_degree']}")
        
        if user_profile.get('ent_score'):
            prompt_parts.append(f"Балл ЕНТ: {user_profile['ent_score']}")
        
        if user_profile.get('dream_profession'):
            prompt_parts.append(f"Мечтает стать: {user_profile['dream_profession']}")
        
        if user_profile.get('scholarship_needed'):
            prompt_parts.append("Нужен грант/стипендия")
        
        if user_profile.get('max_tuition'):
            prompt_parts.append(f"Бюджет: до {user_profile['max_tuition']} тг/год")
        
        prompt_parts.append("\nПредложи 3-5 подходящих университетов с:")
        prompt_parts.append("- Названием и городом")
        prompt_parts.append("- Почему подходит этому студенту")  
        prompt_parts.append("- Рекомендуемые программы")
        prompt_parts.append("- Примерная стоимость и наличие грантов")
        
        prompt = "\n".join(prompt_parts)
        
        return self.chat(prompt)


# Singleton instance
gemini_assistant = GeminiAssistant()

