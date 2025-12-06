'use client'

import { useState, useRef, useEffect } from 'react'
import { aiAPI } from '@/lib/api'
import {
  PaperAirplaneIcon,
  SparklesIcon,
  UserCircleIcon,
  CpuChipIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  LightBulbIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Привет! Я ваш AI-ассистент EduAtlassia. Помогу вам выбрать подходящий университет и программу обучения в Казахстане. Расскажите, что вы ищете?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      const response = await aiAPI.chat(userMessage)
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response.data.answer
      }])
    } catch (error: any) {
      console.error('Error sending message:', error)
      
      let errorMessage = 'Извините, произошла ошибка при обработке запроса.'
      
      if (error.message?.includes('fetch') || error.message?.includes('network')) {
        errorMessage = '⚠️ Не удаётся подключиться к серверу. Убедитесь, что бэкенд запущен на порту 8000.\n\nДля запуска бэкенда выполните:\n```\ncd backend\n.\\venv\\Scripts\\Activate.ps1\npython -m uvicorn app.main:app --host 127.0.0.1 --port 8000\n```'
      } else if (error.message?.includes('500')) {
        errorMessage = '⚠️ Ошибка на сервере. Попробуйте ещё раз через несколько секунд.'
      }
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: errorMessage
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickQuestions = [
    { icon: AcademicCapIcon, text: 'IT-специальности', question: 'Какие университеты лучше для IT-специальностей?' },
    { icon: CurrencyDollarIcon, text: 'Гранты и стипендии', question: 'Какие есть гранты и стипендии?' },
    { icon: DocumentTextIcon, text: 'Документы для поступления', question: 'Какие нужны документы для поступления?' },
    { icon: GlobeAltIcon, text: 'Обучение за рубежом', question: 'Есть ли программы обмена с зарубежными вузами?' },
    { icon: LightBulbIcon, text: 'Выбор специальности', question: 'Как выбрать подходящую специальность?' },
    { icon: BookOpenIcon, text: 'Поступление на бюджет', question: 'Как поступить на бюджет?' },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl mb-6 animate-pulse-glow">
            <SparklesIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4">
            AI-<span className="gradient-text">Ассистент</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
            Интеллектуальный помощник по выбору университета и программы обучения
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            {/* AI Info Card */}
            <div className="card-neon p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center animate-pulse-glow">
                <CpuChipIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">EduAssistant AI</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Персональный помощник по образованию в Казахстане
              </p>
            </div>

            {/* Quick Questions */}
            <div className="card-neon p-4">
              <h4 className="font-semibold mb-4 text-[var(--text-secondary)]">Быстрые вопросы</h4>
              <div className="space-y-2">
                {quickQuestions.map((q, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(q.question)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm transition-all duration-300 bg-[var(--surface-light)] hover:bg-[rgba(99,102,241,0.2)] hover:-translate-y-0.5 border border-transparent hover:border-[rgba(99,102,241,0.3)]"
                  >
                    <q.icon className="w-5 h-5 text-[var(--primary-color)] flex-shrink-0" />
                    <span>{q.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3 card-neon overflow-hidden flex flex-col h-[700px] animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            {/* Chat Header */}
            <div className="px-6 py-4 border-b border-[rgba(99,102,241,0.1)] bg-[var(--surface-light)]">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="font-semibold">Чат с EduAssistant</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-4 animate-fadeIn ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                        <CpuChipIcon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[75%] rounded-2xl px-5 py-4 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-br-md shadow-lg'
                        : 'bg-[var(--surface-light)] border border-[rgba(99,102,241,0.2)] rounded-bl-md'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  </div>

                  {message.role === 'user' && (
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-[var(--surface-light)] rounded-xl flex items-center justify-center border border-[rgba(99,102,241,0.2)]">
                        <UserCircleIcon className="w-6 h-6 text-[var(--text-secondary)]" />
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Loading indicator */}
              {loading && (
                <div className="flex gap-4 justify-start animate-fadeIn">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <CpuChipIcon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="bg-[var(--surface-light)] border border-[rgba(99,102,241,0.2)] rounded-2xl rounded-bl-md px-5 py-4">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-[var(--primary-color)] rounded-full animate-bounce" />
                      <div className="w-2.5 h-2.5 bg-[var(--primary-color)] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <div className="w-2.5 h-2.5 bg-[var(--primary-color)] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="px-6 py-4 border-t border-[rgba(99,102,241,0.1)] bg-[var(--surface-light)]">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Напишите ваш вопрос..."
                  className="input-neon flex-1"
                  disabled={loading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || loading}
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-105 transition-all duration-300 glow"
                >
                  <PaperAirplaneIcon className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 text-center text-[var(--text-secondary)] animate-fadeIn" style={{ animationDelay: '0.3s' }}>
          <p>AI-ассистент использует данные о всех университетах Казахстана для персонализированных рекомендаций</p>
        </div>
      </div>
    </div>
  )
}
