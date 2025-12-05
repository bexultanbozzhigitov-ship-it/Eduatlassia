try:
    from langchain_community.embeddings import OpenAIEmbeddings
    from langchain_community.vectorstores import Chroma
    from langchain.text_splitter import RecursiveCharacterTextSplitter
    LANGCHAIN_AVAILABLE = True
except ImportError:
    LANGCHAIN_AVAILABLE = False

from app.core.config import settings
import os

class UniversityEmbeddings:
    def __init__(self):
        if not LANGCHAIN_AVAILABLE:
            self.embeddings = None
            self.vectorstore = None
            self.text_splitter = None
            return
            
        self.embeddings = OpenAIEmbeddings(
            openai_api_key=settings.OPENAI_API_KEY
        ) if settings.OPENAI_API_KEY else None
        
        self.persist_directory = settings.CHROMA_PERSIST_DIRECTORY
        os.makedirs(self.persist_directory, exist_ok=True)
        
        self.vectorstore = None
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200,
            length_function=len,
        )
    
    def create_vectorstore(self, documents):
        """Создать векторное хранилище из документов"""
        if not self.embeddings:
            return None
            
        texts = self.text_splitter.split_documents(documents)
        
        self.vectorstore = Chroma.from_documents(
            documents=texts,
            embedding=self.embeddings,
            persist_directory=self.persist_directory
        )
        
        self.vectorstore.persist()
        return self.vectorstore
    
    def load_vectorstore(self):
        """Загрузить существующее векторное хранилище"""
        if not self.embeddings:
            return None
            
        self.vectorstore = Chroma(
            persist_directory=self.persist_directory,
            embedding_function=self.embeddings
        )
        return self.vectorstore
    
    def add_documents(self, documents):
        """Добавить новые документы в векторное хранилище"""
        if not self.vectorstore:
            return self.create_vectorstore(documents)
        
        texts = self.text_splitter.split_documents(documents)
        self.vectorstore.add_documents(texts)
        self.vectorstore.persist()
    
    def similarity_search(self, query: str, k: int = 5):
        """Поиск похожих документов"""
        if not self.vectorstore:
            self.load_vectorstore()
        
        if not self.vectorstore:
            return []
        
        return self.vectorstore.similarity_search(query, k=k)

# Global instance
university_embeddings = UniversityEmbeddings()

