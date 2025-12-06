'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  UserCircleIcon,
  AcademicCapIcon,
  SparklesIcon,
  HeartIcon,
  StarIcon,
  BriefcaseIcon,
  MapPinIcon,
  PhoneIcon,
  CalendarIcon,
  LanguageIcon,
  CurrencyDollarIcon,
  HomeModernIcon,
  DocumentTextIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  PlusIcon,
  XMarkIcon,
  ArrowPathIcon,
  ChevronRightIcon,
  TrophyIcon,
  LightBulbIcon,
  BookOpenIcon,
  BuildingLibraryIcon
} from '@heroicons/react/24/outline'

interface UserProfile {
  id: number
  email: string
  full_name: string | null
  avatar_url: string | null
  phone: string | null
  city: string | null
  birth_date: string | null
  current_education: string | null
  graduation_year: number | null
  school_name: string | null
  gpa: string | null
  ent_score: number | null
  skills: string[]
  interests: string[]
  subjects: string[]
  languages: string[]
  preferred_degree: string | null
  preferred_city: string | null
  preferred_language: string | null
  max_tuition: number | null
  scholarship_needed: boolean
  dormitory_needed: boolean
  career_goals: string | null
  dream_profession: string | null
  about_me: string | null
  achievements: string[]
}

const PRESET_SKILLS = [
  'Программирование', 'Математика', 'Физика', 'Химия', 'Биология',
  'Английский язык', 'Писательство', 'Публичные выступления',
  'Лидерство', 'Работа в команде', 'Креативность', 'Аналитика',
  'Дизайн', 'Музыка', 'Спорт', 'Волонтёрство'
]

const PRESET_INTERESTS = [
  'IT и технологии', 'Медицина', 'Бизнес и экономика', 'Право',
  'Инженерия', 'Архитектура', 'Педагогика', 'Журналистика',
  'Искусство и дизайн', 'Музыка', 'Спорт', 'Наука',
  'Психология', 'Социология', 'Экология', 'Международные отношения'
]

const PRESET_SUBJECTS = [
  'Математика', 'Физика', 'Химия', 'Биология', 'Информатика',
  'История', 'География', 'Казахский язык', 'Русский язык',
  'Английский язык', 'Литература', 'Обществознание', 'Экономика'
]

const PRESET_LANGUAGES = [
  'Казахский', 'Русский', 'Английский', 'Турецкий', 'Китайский',
  'Немецкий', 'Французский', 'Корейский', 'Японский', 'Арабский'
]

const CITIES = [
  'Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе',
  'Тараз', 'Павлодар', 'Усть-Каменогорск', 'Семей', 'Атырау',
  'Костанай', 'Кызылорда', 'Петропавловск', 'Актау', 'Уральск'
]

export default function ProfilePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('personal')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [completeness, setCompleteness] = useState(0)
  const [recommendations, setRecommendations] = useState<string | null>(null)
  const [loadingRecs, setLoadingRecs] = useState(false)
  const [newItem, setNewItem] = useState({ skills: '', interests: '', subjects: '', languages: '', achievements: '' })

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  useEffect(() => {
    fetchProfile()
  }, [])

  const getAuthHeaders = () => {
    const token = localStorage.getItem('auth_token')
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('auth_token')
      if (!token) {
        router.push('/auth')
        return
      }

      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: getAuthHeaders()
      })

      if (response.status === 401) {
        localStorage.removeItem('auth_token')
        router.push('/auth')
        return
      }

      const data = await response.json()
      setProfile({
        ...data,
        skills: data.skills || [],
        interests: data.interests || [],
        subjects: data.subjects || [],
        languages: data.languages || [],
        achievements: data.achievements || []
      })

      // Fetch completeness
      const compResponse = await fetch(`${API_URL}/api/auth/profile/completeness`, {
        headers: getAuthHeaders()
      })
      if (compResponse.ok) {
        const compData = await compResponse.json()
        setCompleteness(compData.percentage)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const saveProfile = async () => {
    if (!profile) return
    setSaving(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          full_name: profile.full_name,
          phone: profile.phone,
          city: profile.city,
          birth_date: profile.birth_date,
          current_education: profile.current_education,
          graduation_year: profile.graduation_year,
          school_name: profile.school_name,
          gpa: profile.gpa,
          ent_score: profile.ent_score,
          skills: profile.skills,
          interests: profile.interests,
          subjects: profile.subjects,
          languages: profile.languages,
          preferred_degree: profile.preferred_degree,
          preferred_city: profile.preferred_city,
          preferred_language: profile.preferred_language,
          max_tuition: profile.max_tuition,
          scholarship_needed: profile.scholarship_needed,
          dormitory_needed: profile.dormitory_needed,
          career_goals: profile.career_goals,
          dream_profession: profile.dream_profession,
          about_me: profile.about_me,
          achievements: profile.achievements
        })
      })

      if (response.ok) {
        fetchProfile() // Refresh completeness
      }
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setSaving(false)
    }
  }

  const getRecommendations = async () => {
    setLoadingRecs(true)
    try {
      const response = await fetch(`${API_URL}/api/recommendations/for-me`, {
        headers: getAuthHeaders()
      })
      const data = await response.json()
      setRecommendations(data.recommendations)
    } catch (error) {
      console.error('Error getting recommendations:', error)
    } finally {
      setLoadingRecs(false)
    }
  }

  const updateField = (field: keyof UserProfile, value: any) => {
    if (profile) {
      setProfile({ ...profile, [field]: value })
    }
  }

  const addToList = (field: 'skills' | 'interests' | 'subjects' | 'languages' | 'achievements', item: string) => {
    if (!profile || !item.trim()) return
    if (!profile[field].includes(item.trim())) {
      updateField(field, [...profile[field], item.trim()])
    }
    setNewItem({ ...newItem, [field]: '' })
  }

  const removeFromList = (field: 'skills' | 'interests' | 'subjects' | 'languages' | 'achievements', item: string) => {
    if (!profile) return
    updateField(field, profile[field].filter(i => i !== item))
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    router.push('/auth')
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="loader w-16 h-16 mx-auto mb-4" />
          <p className="text-[var(--text-secondary)]">Загрузка профиля...</p>
        </div>
      </div>
    )
  }

  if (!profile) return null

  const tabs = [
    { id: 'personal', name: 'Личные данные', icon: UserCircleIcon },
    { id: 'education', name: 'Образование', icon: AcademicCapIcon },
    { id: 'skills', name: 'Умения и интересы', icon: StarIcon },
    { id: 'preferences', name: 'Предпочтения', icon: HeartIcon },
    { id: 'career', name: 'Карьера', icon: BriefcaseIcon },
    { id: 'recommendations', name: 'AI Рекомендации', icon: SparklesIcon }
  ]

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {profile.full_name?.charAt(0) || profile.email.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[var(--text-color)]">
                  {profile.full_name || 'Ваш профиль'}
                </h1>
                <p className="text-[var(--text-secondary)]">{profile.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Profile Completeness */}
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[var(--surface-color)] border border-[var(--border-color)]">
                <div className="relative w-12 h-12">
                  <svg className="w-12 h-12 -rotate-90">
                    <circle
                      cx="24" cy="24" r="20"
                      stroke="var(--surface-light)"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="24" cy="24" r="20"
                      stroke="url(#progressGradient)"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${completeness * 1.26} 126`}
                    />
                    <defs>
                      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[var(--text-color)]">
                    {completeness}%
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-color)]">Профиль</p>
                  <p className="text-xs text-[var(--text-secondary)]">заполнен</p>
                </div>
              </div>

              <button
                onClick={saveProfile}
                disabled={saving}
                className="btn-neon"
              >
                {saving ? (
                  <>
                    <ArrowPathIcon className="w-5 h-5 animate-spin" />
                    <span>Сохранение...</span>
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>Сохранить</span>
                  </>
                )}
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-[var(--text-secondary)] hover:text-red-400 hover:bg-red-500/10 transition-all"
              >
                Выйти
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="card-neon p-2 lg:sticky lg:top-28">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-500/20 to-purple-600/20 text-white border-l-2 border-indigo-500'
                      : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--surface-light)]'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="card-neon p-6 lg:p-8">
              {/* Personal Info Tab */}
              {activeTab === 'personal' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <UserCircleIcon className="w-6 h-6 text-indigo-400" />
                    <h2 className="text-xl font-bold text-[var(--text-color)]">Личные данные</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Полное имя
                      </label>
                      <input
                        type="text"
                        value={profile.full_name || ''}
                        onChange={(e) => updateField('full_name', e.target.value)}
                        className="input-neon w-full"
                        placeholder="Иван Иванов"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <PhoneIcon className="w-4 h-4 inline mr-1" />
                        Телефон
                      </label>
                      <input
                        type="tel"
                        value={profile.phone || ''}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className="input-neon w-full"
                        placeholder="+7 (777) 123-45-67"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <MapPinIcon className="w-4 h-4 inline mr-1" />
                        Город
                      </label>
                      <select
                        value={profile.city || ''}
                        onChange={(e) => updateField('city', e.target.value)}
                        className="select-neon w-full"
                      >
                        <option value="">Выберите город</option>
                        {CITIES.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <CalendarIcon className="w-4 h-4 inline mr-1" />
                        Дата рождения
                      </label>
                      <input
                        type="date"
                        value={profile.birth_date || ''}
                        onChange={(e) => updateField('birth_date', e.target.value)}
                        className="input-neon w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      <DocumentTextIcon className="w-4 h-4 inline mr-1" />
                      О себе
                    </label>
                    <textarea
                      value={profile.about_me || ''}
                      onChange={(e) => updateField('about_me', e.target.value)}
                      className="input-neon w-full min-h-[120px] resize-none"
                      placeholder="Расскажите о себе..."
                    />
                  </div>
                </div>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <AcademicCapIcon className="w-6 h-6 text-indigo-400" />
                    <h2 className="text-xl font-bold text-[var(--text-color)]">Образование</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Текущее образование
                      </label>
                      <select
                        value={profile.current_education || ''}
                        onChange={(e) => updateField('current_education', e.target.value)}
                        className="select-neon w-full"
                      >
                        <option value="">Выберите</option>
                        <option value="school_9">9 класс</option>
                        <option value="school_10">10 класс</option>
                        <option value="school_11">11 класс</option>
                        <option value="school_graduate">Выпускник школы</option>
                        <option value="college">Колледж</option>
                        <option value="university">Университет</option>
                        <option value="graduate">Выпускник вуза</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Год окончания
                      </label>
                      <input
                        type="number"
                        value={profile.graduation_year || ''}
                        onChange={(e) => updateField('graduation_year', parseInt(e.target.value) || null)}
                        className="input-neon w-full"
                        placeholder="2025"
                        min="2020"
                        max="2035"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Название школы/колледжа
                      </label>
                      <input
                        type="text"
                        value={profile.school_name || ''}
                        onChange={(e) => updateField('school_name', e.target.value)}
                        className="input-neon w-full"
                        placeholder="НИШ ФМН г. Алматы"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Средний балл (GPA)
                      </label>
                      <input
                        type="text"
                        value={profile.gpa || ''}
                        onChange={(e) => updateField('gpa', e.target.value)}
                        className="input-neon w-full"
                        placeholder="4.5"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Балл ЕНТ (если сдавали)
                      </label>
                      <input
                        type="number"
                        value={profile.ent_score || ''}
                        onChange={(e) => updateField('ent_score', parseInt(e.target.value) || null)}
                        className="input-neon w-full"
                        placeholder="120"
                        min="0"
                        max="140"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Skills & Interests Tab */}
              {activeTab === 'skills' && (
                <div className="space-y-8 animate-fadeIn">
                  {/* Skills */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <StarIcon className="w-6 h-6 text-indigo-400" />
                      <h2 className="text-xl font-bold text-[var(--text-color)]">Навыки и умения</h2>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mb-4">
                      Выберите свои сильные стороны или добавьте свои
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {PRESET_SKILLS.map(skill => (
                        <button
                          key={skill}
                          onClick={() => addToList('skills', skill)}
                          disabled={profile.skills.includes(skill)}
                          className={`tag cursor-pointer ${
                            profile.skills.includes(skill)
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:bg-indigo-500/30'
                          }`}
                        >
                          <PlusIcon className="w-4 h-4 inline mr-1" />
                          {skill}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2 mb-4">
                      <input
                        type="text"
                        value={newItem.skills}
                        onChange={(e) => setNewItem({ ...newItem, skills: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && addToList('skills', newItem.skills)}
                        className="input-neon flex-1"
                        placeholder="Добавить свой навык..."
                      />
                      <button
                        onClick={() => addToList('skills', newItem.skills)}
                        className="btn-neon"
                      >
                        <PlusIcon className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map(skill => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-600/20 border border-indigo-500/30 text-white"
                        >
                          {skill}
                          <button
                            onClick={() => removeFromList('skills', skill)}
                            className="hover:text-red-400 transition-colors"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <HeartIcon className="w-6 h-6 text-pink-400" />
                      <h2 className="text-xl font-bold text-[var(--text-color)]">Интересы</h2>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {PRESET_INTERESTS.map(interest => (
                        <button
                          key={interest}
                          onClick={() => addToList('interests', interest)}
                          disabled={profile.interests.includes(interest)}
                          className={`tag cursor-pointer border-pink-500/30 text-pink-400 ${
                            profile.interests.includes(interest)
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:bg-pink-500/20'
                          }`}
                        >
                          <PlusIcon className="w-4 h-4 inline mr-1" />
                          {interest}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map(interest => (
                        <span
                          key={interest}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-orange-500/20 border border-pink-500/30 text-white"
                        >
                          {interest}
                          <button
                            onClick={() => removeFromList('interests', interest)}
                            className="hover:text-red-400 transition-colors"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Favorite Subjects */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpenIcon className="w-6 h-6 text-cyan-400" />
                      <h2 className="text-xl font-bold text-[var(--text-color)]">Любимые предметы</h2>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {PRESET_SUBJECTS.map(subject => (
                        <button
                          key={subject}
                          onClick={() => addToList('subjects', subject)}
                          disabled={profile.subjects.includes(subject)}
                          className={`tag cursor-pointer border-cyan-500/30 text-cyan-400 ${
                            profile.subjects.includes(subject)
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:bg-cyan-500/20'
                          }`}
                        >
                          <PlusIcon className="w-4 h-4 inline mr-1" />
                          {subject}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {profile.subjects.map(subject => (
                        <span
                          key={subject}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-white"
                        >
                          {subject}
                          <button
                            onClick={() => removeFromList('subjects', subject)}
                            className="hover:text-red-400 transition-colors"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Languages */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <LanguageIcon className="w-6 h-6 text-green-400" />
                      <h2 className="text-xl font-bold text-[var(--text-color)]">Знание языков</h2>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {PRESET_LANGUAGES.map(lang => (
                        <button
                          key={lang}
                          onClick={() => addToList('languages', lang)}
                          disabled={profile.languages.includes(lang)}
                          className={`tag cursor-pointer border-green-500/30 text-green-400 ${
                            profile.languages.includes(lang)
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:bg-green-500/20'
                          }`}
                        >
                          <PlusIcon className="w-4 h-4 inline mr-1" />
                          {lang}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {profile.languages.map(lang => (
                        <span
                          key={lang}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-white"
                        >
                          {lang}
                          <button
                            onClick={() => removeFromList('languages', lang)}
                            className="hover:text-red-400 transition-colors"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Preferences Tab */}
              {activeTab === 'preferences' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <HeartIcon className="w-6 h-6 text-indigo-400" />
                    <h2 className="text-xl font-bold text-[var(--text-color)]">Предпочтения для обучения</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <AcademicCapIcon className="w-4 h-4 inline mr-1" />
                        Желаемая степень
                      </label>
                      <select
                        value={profile.preferred_degree || ''}
                        onChange={(e) => updateField('preferred_degree', e.target.value)}
                        className="select-neon w-full"
                      >
                        <option value="">Выберите</option>
                        <option value="bachelor">Бакалавр</option>
                        <option value="master">Магистр</option>
                        <option value="phd">Докторантура (PhD)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <MapPinIcon className="w-4 h-4 inline mr-1" />
                        Предпочитаемый город
                      </label>
                      <select
                        value={profile.preferred_city || ''}
                        onChange={(e) => updateField('preferred_city', e.target.value)}
                        className="select-neon w-full"
                      >
                        <option value="">Не важно</option>
                        {CITIES.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <LanguageIcon className="w-4 h-4 inline mr-1" />
                        Язык обучения
                      </label>
                      <select
                        value={profile.preferred_language || ''}
                        onChange={(e) => updateField('preferred_language', e.target.value)}
                        className="select-neon w-full"
                      >
                        <option value="">Не важно</option>
                        <option value="Казахский">Казахский</option>
                        <option value="Русский">Русский</option>
                        <option value="Английский">Английский</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        <CurrencyDollarIcon className="w-4 h-4 inline mr-1" />
                        Максимальная стоимость обучения (тг/год)
                      </label>
                      <input
                        type="number"
                        value={profile.max_tuition || ''}
                        onChange={(e) => updateField('max_tuition', parseInt(e.target.value) || null)}
                        className="input-neon w-full"
                        placeholder="2000000"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 mt-6">
                    <label className="flex items-center gap-3 p-4 rounded-xl bg-[var(--surface-light)] cursor-pointer hover:bg-[var(--surface-color)] transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.scholarship_needed}
                        onChange={(e) => updateField('scholarship_needed', e.target.checked)}
                        className="w-5 h-5 rounded accent-indigo-500"
                      />
                      <div>
                        <span className="font-medium text-[var(--text-color)]">Нужна стипендия/грант</span>
                        <p className="text-sm text-[var(--text-secondary)]">Показывать университеты с грантами</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-4 rounded-xl bg-[var(--surface-light)] cursor-pointer hover:bg-[var(--surface-color)] transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.dormitory_needed}
                        onChange={(e) => updateField('dormitory_needed', e.target.checked)}
                        className="w-5 h-5 rounded accent-indigo-500"
                      />
                      <div className="flex items-center gap-2">
                        <HomeModernIcon className="w-5 h-5 text-indigo-400" />
                        <div>
                          <span className="font-medium text-[var(--text-color)]">Нужно общежитие</span>
                          <p className="text-sm text-[var(--text-secondary)]">Показывать университеты с общежитием</p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* Career Tab */}
              {activeTab === 'career' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <BriefcaseIcon className="w-6 h-6 text-indigo-400" />
                    <h2 className="text-xl font-bold text-[var(--text-color)]">Карьерные цели</h2>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      <LightBulbIcon className="w-4 h-4 inline mr-1" />
                      Профессия мечты
                    </label>
                    <input
                      type="text"
                      value={profile.dream_profession || ''}
                      onChange={(e) => updateField('dream_profession', e.target.value)}
                      className="input-neon w-full"
                      placeholder="Software Engineer в Google"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      Опишите ваши карьерные цели
                    </label>
                    <textarea
                      value={profile.career_goals || ''}
                      onChange={(e) => updateField('career_goals', e.target.value)}
                      className="input-neon w-full min-h-[150px] resize-none"
                      placeholder="Я хочу стать специалистом в области IT, создавать инновационные продукты..."
                    />
                  </div>

                  {/* Achievements */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <TrophyIcon className="w-6 h-6 text-yellow-400" />
                      <h3 className="text-lg font-bold text-[var(--text-color)]">Достижения</h3>
                    </div>

                    <div className="flex gap-2 mb-4">
                      <input
                        type="text"
                        value={newItem.achievements}
                        onChange={(e) => setNewItem({ ...newItem, achievements: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && addToList('achievements', newItem.achievements)}
                        className="input-neon flex-1"
                        placeholder="Олимпиада по математике - 1 место..."
                      />
                      <button
                        onClick={() => addToList('achievements', newItem.achievements)}
                        className="btn-neon"
                      >
                        <PlusIcon className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {profile.achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface-light)] border border-yellow-500/20"
                        >
                          <div className="flex items-center gap-3">
                            <TrophyIcon className="w-5 h-5 text-yellow-400" />
                            <span className="text-[var(--text-color)]">{achievement}</span>
                          </div>
                          <button
                            onClick={() => removeFromList('achievements', achievement)}
                            className="text-[var(--text-secondary)] hover:text-red-400 transition-colors"
                          >
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* AI Recommendations Tab */}
              {activeTab === 'recommendations' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <SparklesIcon className="w-6 h-6 text-indigo-400" />
                      <h2 className="text-xl font-bold text-[var(--text-color)]">AI Рекомендации</h2>
                    </div>
                    <button
                      onClick={getRecommendations}
                      disabled={loadingRecs}
                      className="btn-neon"
                    >
                      {loadingRecs ? (
                        <>
                          <ArrowPathIcon className="w-5 h-5 animate-spin" />
                          <span>Анализ...</span>
                        </>
                      ) : (
                        <>
                          <SparklesIcon className="w-5 h-5" />
                          <span>Получить рекомендации</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Profile Summary */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-600/10 border border-indigo-500/20">
                    <h3 className="font-semibold text-[var(--text-color)] mb-4">Ваш профиль для AI:</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start gap-2">
                        <StarIcon className="w-4 h-4 text-indigo-400 mt-0.5" />
                        <div>
                          <span className="text-[var(--text-secondary)]">Навыки:</span>
                          <p className="text-[var(--text-color)]">
                            {profile.skills.length > 0 ? profile.skills.join(', ') : 'Не указаны'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <HeartIcon className="w-4 h-4 text-pink-400 mt-0.5" />
                        <div>
                          <span className="text-[var(--text-secondary)]">Интересы:</span>
                          <p className="text-[var(--text-color)]">
                            {profile.interests.length > 0 ? profile.interests.join(', ') : 'Не указаны'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <BookOpenIcon className="w-4 h-4 text-cyan-400 mt-0.5" />
                        <div>
                          <span className="text-[var(--text-secondary)]">Предметы:</span>
                          <p className="text-[var(--text-color)]">
                            {profile.subjects.length > 0 ? profile.subjects.join(', ') : 'Не указаны'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <LightBulbIcon className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <div>
                          <span className="text-[var(--text-secondary)]">Мечта:</span>
                          <p className="text-[var(--text-color)]">
                            {profile.dream_profession || 'Не указана'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {completeness < 50 && (
                      <div className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                        <p className="text-sm text-yellow-300">
                          ⚠️ Заполните профиль хотя бы на 50% для более точных рекомендаций
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Recommendations */}
                  {loadingRecs && (
                    <div className="text-center py-12">
                      <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[var(--surface-color)] border border-indigo-500/20">
                        <div className="loader w-6 h-6 border-2" />
                        <span className="text-[var(--text-color)]">AI анализирует ваш профиль...</span>
                      </div>
                    </div>
                  )}

                  {recommendations && !loadingRecs && (
                    <div className="p-6 rounded-2xl bg-[var(--surface-color)] border border-[var(--border-color)]">
                      <div className="flex items-center gap-2 mb-4">
                        <BuildingLibraryIcon className="w-5 h-5 text-indigo-400" />
                        <h3 className="font-semibold text-[var(--text-color)]">Рекомендованные университеты</h3>
                      </div>
                      <div className="prose prose-invert max-w-none">
                        <div className="text-[var(--text-color)] whitespace-pre-wrap leading-relaxed">
                          {recommendations}
                        </div>
                      </div>
                    </div>
                  )}

                  {!recommendations && !loadingRecs && (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center">
                        <SparklesIcon className="w-10 h-10 text-indigo-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-[var(--text-color)] mb-2">
                        Получите персональные рекомендации
                      </h3>
                      <p className="text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
                        Наш AI проанализирует ваш профиль и подберёт лучшие университеты 
                        специально для вас
                      </p>
                      <button
                        onClick={getRecommendations}
                        className="btn-neon"
                      >
                        <SparklesIcon className="w-5 h-5" />
                        <span>Начать анализ</span>
                        <ArrowRightIcon className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

