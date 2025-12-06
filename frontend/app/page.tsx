'use client'

import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import { 
  AcademicCapIcon, 
  BuildingLibraryIcon, 
  DocumentCheckIcon,
  GlobeAltIcon,
  ScaleIcon,
  CubeIcon,
  SparklesIcon,
  RocketLaunchIcon,
  StarIcon,
  MapPinIcon,
  UsersIcon,
  ArrowRightIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import { universitiesAPI, University } from '@/lib/api'

// Animated counter component
function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const step = target / (duration / 16)
          let current = 0
          
          const timer = setInterval(() => {
            current += step
            if (current >= target) {
              current = target
              clearInterval(timer)
            }
            setCount(Math.floor(current))
          }, 16)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-black font-montserrat gradient-text">
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export default function Home() {
  const [universities, setUniversities] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  useEffect(() => {
    fetchUniversities()
  }, [])

  const fetchUniversities = async () => {
    try {
      const response = await universitiesAPI.getAll({ limit: 3 })
      setUniversities(response.data)
    } catch (error) {
      console.error('Error fetching universities:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleFavorite = (id: number) => {
    setFavorites(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const features = [
    {
      id: 1,
      title: 'Университеты',
      description: 'Полная информация о миссии, истории и достижениях университетов Казахстана',
      icon: BuildingLibraryIcon,
      link: '/universities'
    },
    {
      id: 2,
      title: 'Программы',
      description: 'Академические программы бакалавриата, магистратуры и докторантуры',
      icon: AcademicCapIcon,
      link: '/programs'
    },
    {
      id: 3,
      title: 'Поступление',
      description: 'Требования, сроки подачи документов, стипендии и гранты',
      icon: DocumentCheckIcon,
      link: '/admissions'
    },
    {
      id: 4,
      title: '3D-Туры',
      description: 'Виртуальные экскурсии по кампусам университетов',
      icon: CubeIcon,
      link: '/tours'
    },
    {
      id: 5,
      title: 'Международное',
      description: 'Программы обмена и партнерские университеты',
      icon: GlobeAltIcon,
      link: '/international'
    },
    {
      id: 6,
      title: 'Сравнение',
      description: 'Сравнивайте университеты и программы обучения',
      icon: ScaleIcon,
      link: '/comparison'
    }
  ]

  const stats = [
    { target: 120, label: 'Университетов', suffix: '+' },
    { target: 500, label: 'Программ обучения', suffix: '+' },
    { target: 15000, label: 'Студентов выбрали', suffix: '' },
    { target: 95, label: 'Успешных поступлений', suffix: '%' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Interactive Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="floating-shape w-[500px] h-[500px] top-[5%] right-[-10%] opacity-20" />
          <div className="floating-shape w-[400px] h-[400px] bottom-[10%] left-[-5%] opacity-15 bg-gradient-to-br from-cyan-500 to-blue-600" style={{animationDelay: '-8s'}} />
          <div className="floating-shape w-[300px] h-[300px] top-[40%] right-[30%] opacity-10" style={{animationDelay: '-15s'}} />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl animate-fadeIn">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black font-space-grotesk leading-tight mb-8">
              <span className="gradient-text">Образование</span>
              <br />
              <span className="text-[var(--text-color)]">нового поколения</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-10 max-w-2xl leading-relaxed">
              Откройте мир возможностей с первым интеллектуальным каталогом университетов Казахстана. 
              AI-помощник подберёт идеальную программу обучения.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/universities" className="btn-neon">
                <span>Начать поиск</span>
                <RocketLaunchIcon className="w-6 h-6" />
              </Link>
              <Link 
                href="/ai-assistant" 
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-[var(--primary-color)] text-[var(--primary-color)] font-semibold text-lg hover:bg-[var(--primary-color)] hover:text-white transition-all duration-300"
              >
                <SparklesIcon className="w-6 h-6" />
                <span>AI-Ассистент</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-[var(--primary-color)] flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[var(--primary-color)] rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4">
              <span className="gradient-text">EduAtlassia</span> в цифрах
            </h2>
            <p className="text-xl text-[var(--text-secondary)]">
              Помогаем тысячам студентов найти идеальный университет
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="card-neon p-8 text-center animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                <div className="text-[var(--text-secondary)] mt-3 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[var(--surface-color)]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4">
              Наши <span className="gradient-text">возможности</span>
            </h2>
            <p className="text-xl text-[var(--text-secondary)]">
              Всё для осознанного выбора образования
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Link 
                key={feature.id} 
                href={feature.link}
                className="card-neon p-8 group animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300 glow">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[var(--primary-color)] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[var(--primary-color)] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Подробнее</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Universities Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-4">
              Топ <span className="gradient-text">университеты</span>
            </h2>
            <p className="text-xl text-[var(--text-secondary)]">
              Ведущие учебные заведения Казахстана
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card-neon overflow-hidden">
                  <div className="h-56 skeleton" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 skeleton w-3/4" />
                    <div className="h-4 skeleton w-1/2" />
                    <div className="h-20 skeleton" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {universities.map((uni, index) => (
                <div 
                  key={uni.id}
                  className="card-neon overflow-hidden group animate-fadeIn"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600">
                    {uni.cover_image_url && (
                      <img 
                        src={uni.cover_image_url} 
                        alt={uni.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}
                    {uni.ranking_national && (
                      <div className="absolute top-4 right-4 badge">
                        <StarIcon className="w-4 h-4 text-yellow-400" />
                        #{uni.ranking_national}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 gradient-text line-clamp-2">
                      {uni.name}
                    </h3>
                    
                    {uni.city && (
                      <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-4">
                        <MapPinIcon className="w-5 h-5 text-[var(--primary-color)]" />
                        {uni.city}
                      </div>
                    )}

                    {uni.description && (
                      <p className="text-[var(--text-secondary)] mb-6 line-clamp-3">
                        {uni.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mb-6">
                      {uni.student_count && (
                        <span className="tag">
                          <UsersIcon className="w-4 h-4 inline mr-1" />
                          {uni.student_count.toLocaleString()} студентов
                        </span>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-[rgba(99,102,241,0.1)]">
                      <Link 
                        href={`/universities/${uni.id}`}
                        className="flex items-center gap-2 text-[var(--primary-color)] font-semibold hover:gap-3 transition-all"
                      >
                        <span>Подробнее</span>
                        <ArrowRightIcon className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => toggleFavorite(uni.id)}
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                          favorites.has(uni.id)
                            ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white glow'
                            : 'bg-[rgba(99,102,241,0.1)] text-[var(--primary-color)] hover:scale-110'
                        }`}
                      >
                        {favorites.has(uni.id) ? (
                          <HeartSolidIcon className="w-5 h-5" />
                        ) : (
                          <HeartIcon className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/universities" className="btn-neon">
              <span>Все университеты</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Assistant CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/20" />
        <div className="absolute inset-0">
          <div className="floating-shape w-[400px] h-[400px] top-0 left-[10%] opacity-20" />
          <div className="floating-shape w-[300px] h-[300px] bottom-0 right-[10%] opacity-15 bg-gradient-to-br from-cyan-500 to-blue-600" style={{animationDelay: '-12s'}} />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center animate-pulse-glow">
              <SparklesIcon className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              AI-помощник <span className="gradient-text">подберёт</span> университет
            </h2>
            <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
              Опишите ваши интересы, цели и предпочтения — наш умный ассистент проанализирует 
              все варианты и предложит идеальное решение
            </p>
            <Link href="/ai-assistant" className="btn-neon text-lg px-10 py-5">
              <SparklesIcon className="w-6 h-6" />
              <span>Начать общение с AI</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
