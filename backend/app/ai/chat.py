try:
    from langchain_community.chat_models import ChatOpenAI
    from langchain.chains import ConversationalRetrievalChain
    from langchain.memory import ConversationBufferMemory
    from langchain.prompts import PromptTemplate
    LANGCHAIN_AVAILABLE = True
except ImportError:
    LANGCHAIN_AVAILABLE = False

from app.core.config import settings
from app.ai.embeddings import university_embeddings

class UniversityAIAssistant:
    def __init__(self):
        if not LANGCHAIN_AVAILABLE:
            self.llm = None
            self.memory = None
            self.prompt = None
            self.chain = None
            return
            
        self.llm = ChatOpenAI(
            temperature=0.7,
            model_name=settings.AI_MODEL,
            openai_api_key=settings.OPENAI_API_KEY
        ) if settings.OPENAI_API_KEY else None
        
        self.memory = ConversationBufferMemory(
            memory_key="chat_history",
            return_messages=True,
            output_key="answer"
        )
        
        self.prompt_template = """Ты - интеллектуальный помощник по университетам Республики Казахстан. 
        Твоя задача - помогать пользователям найти подходящий университет и программу обучения.
        
        Используй следующую информацию для ответа на вопрос:
        {context}
        
        История чата:
        {chat_history}
        
        Вопрос пользователя: {question}
        
        Ответь на вопрос подробно и профессионально на русском языке. 
        Если информации недостаточно, скажи об этом честно.
        Предоставляй конкретные данные: названия университетов, программ, стоимость, сроки и т.д.
        
        Ответ:"""
        
        self.prompt = PromptTemplate(
            template=self.prompt_template,
            input_variables=["context", "chat_history", "question"]
        )
        self.chain = None
    
    def create_chain(self):
        """Создать цепочку для разговора"""
        if not self.llm:
            return None
        
        try:
            vectorstore = university_embeddings.load_vectorstore()
            
            if not vectorstore:
                return None
            
            retriever = vectorstore.as_retriever(
                search_kwargs={"k": 5}
            )
            
            chain = ConversationalRetrievalChain.from_llm(
                llm=self.llm,
                retriever=retriever,
                memory=self.memory,
                return_source_documents=True,
                combine_docs_chain_kwargs={"prompt": self.prompt}
            )
            
            return chain
        except Exception as e:
            print(f"Error creating chain: {e}")
            return None
    
    def chat(self, user_message: str):
        """Обработать сообщение пользователя"""
        if not self.llm or not settings.OPENAI_API_KEY:
            return {
                "answer": "AI ассистент недоступен. Пожалуйста, настройте OPENAI_API_KEY.",
                "source_documents": []
            }
        
        chain = self.create_chain()
        
        if not chain:
            return {
                "answer": "Векторное хранилище не инициализировано. Пожалуйста, загрузите данные о университетах.",
                "source_documents": []
            }
        
        try:
            result = chain({"question": user_message})
            return {
                "answer": result["answer"],
                "source_documents": [doc.page_content for doc in result.get("source_documents", [])]
            }
        except Exception as e:
            return {
                "answer": f"Произошла ошибка при обработке запроса: {str(e)}",
                "source_documents": []
            }
    
    def get_recommendations(self, requirements: dict):
        """Получить рекомендации университетов на основе требований"""
        query = self._build_query_from_requirements(requirements)
        return self.chat(query)
    
    def _build_query_from_requirements(self, requirements: dict):
        """Построить запрос из требований пользователя"""
        query_parts = ["Порекомендуй мне университет"]
        
        if requirements.get("city"):
            query_parts.append(f"в городе {requirements['city']}")
        
        if requirements.get("degree_type"):
            query_parts.append(f"с программами {requirements['degree_type']}")
        
        if requirements.get("field"):
            query_parts.append(f"по направлению {requirements['field']}")
        
        if requirements.get("max_tuition"):
            query_parts.append(f"со стоимостью до {requirements['max_tuition']} тенге")
        
        if requirements.get("language"):
            query_parts.append(f"с обучением на {requirements['language']} языке")
        
        return " ".join(query_parts) + "."

# Global instance
ai_assistant = UniversityAIAssistant()

