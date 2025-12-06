'use client'

import { useState, useEffect } from 'react'
import { universitiesAPI, comparisonAPI, University } from '@/lib/api'
import { 
  ScaleIcon, 
  XMarkIcon,
  CheckIcon,
  MapPinIcon,
  UsersIcon,
  CalendarIcon,
  TrophyIcon,
  AcademicCapIcon,
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline'

interface ComparisonData {
  universities: any[]
  comparison: any
}

export default function ComparisonPage() {
  const [universities, setUniversities] = useState<University[]>([])
  const [selectedUniversities, setSelectedUniversities] = useState<number[]>([])
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadingList, setLoadingList] = useState(true)

  useEffect(() => {
    fetchUniversities()
  }, [])

  const fetchUniversities = async () => {
    try {
      setLoadingList(true)
      const response = await universitiesAPI.getAll({ limit: 100 })
      setUniversities(response.data)
    } catch (error) {
      console.error('Error fetching universities:', error)
    } finally {
      setLoadingList(false)
    }
  }

  const toggleUniversity = (id: number) => {
    if (selectedUniversities.includes(id)) {
      setSelectedUniversities(selectedUniversities.filter(uid => uid !== id))
    } else {
      if (selectedUniversities.length < 5) {
        setSelectedUniversities([...selectedUniversities, id])
      }
    }
  }

  const handleCompare = async () => {
    if (selectedUniversities.length < 2) return

    setLoading(true)
    try {
      const response = await comparisonAPI.compareUniversities(selectedUniversities)
      setComparisonData(response.data)
    } catch (error) {
      console.error('Error comparing universities:', error)
    } finally {
      setLoading(false)
    }
  }

  const resetComparison = () => {
    setComparisonData(null)
    setSelectedUniversities([])
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl mb-6 glow">
            <ScaleIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            <span className="gradient-text">Сравнение</span> университетов
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Выберите до 5 университетов для детального сравнения характеристик
          </p>
        </div>

        {!comparisonData ? (
          <>
            {/* Selected Universities */}
            {selectedUniversities.length > 0 && (
              <div className="card-neon p-6 mb-8 animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                  <h2 className="text-xl font-bold">
                    Выбрано: <span className="gradient-text">{selectedUniversities.length}/5</span>
                  </h2>
                  <button
                    onClick={handleCompare}
                    disabled={selectedUniversities.length < 2 || loading}
                    className="btn-neon disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="loader w-5 h-5" />
                    ) : (
                      <ScaleIcon className="w-5 h-5" />
                    )}
                    <span>Сравнить</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedUniversities.map(id => {
                    const uni = universities.find(u => u.id === id)
                    return uni ? (
                      <div
                        key={id}
                        className="flex items-center gap-2 bg-[rgba(99,102,241,0.2)] text-[var(--primary-color)] px-4 py-2 rounded-full border border-[rgba(99,102,241,0.3)]"
                      >
                        <span className="font-medium">{uni.name}</span>
                        <button
                          onClick={() => toggleUniversity(id)}
                          className="w-5 h-5 rounded-full bg-[rgba(99,102,241,0.3)] flex items-center justify-center hover:bg-[rgba(99,102,241,0.5)] transition-colors"
                        >
                          <XMarkIcon className="w-3 h-3" />
                        </button>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* University Selection */}
            {loadingList ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="card-neon p-6">
                    <div className="h-6 skeleton w-3/4 mb-4" />
                    <div className="space-y-2">
                      <div className="h-4 skeleton w-1/2" />
                      <div className="h-4 skeleton w-2/3" />
                      <div className="h-4 skeleton w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {universities.map((university, index) => {
                  const isSelected = selectedUniversities.includes(university.id)
                  return (
                    <div
                      key={university.id}
                      onClick={() => toggleUniversity(university.id)}
                      className={`card-neon p-6 cursor-pointer transition-all duration-300 animate-fadeIn ${
                        isSelected
                          ? 'ring-2 ring-[var(--primary-color)] scale-[1.02]'
                          : 'hover:scale-[1.01]'
                      }`}
                      style={{ animationDelay: `${index * 0.03}s` }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold gradient-text pr-2">
                          {university.name}
                        </h3>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isSelected 
                            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg' 
                            : 'bg-[var(--surface-light)] border border-[rgba(99,102,241,0.3)]'
                        }`}>
                          {isSelected && <CheckIcon className="w-4 h-4 text-white" />}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                        {university.city && (
                          <div className="flex items-center gap-2">
                            <MapPinIcon className="w-4 h-4 text-[var(--primary-color)]" />
                            <span>{university.city}</span>
                          </div>
                        )}
                        {university.student_count && (
                          <div className="flex items-center gap-2">
                            <UsersIcon className="w-4 h-4 text-green-500" />
                            <span>{university.student_count.toLocaleString()} студентов</span>
                          </div>
                        )}
                        {university.founded_year && (
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-orange-500" />
                            <span>Основан: {university.founded_year}</span>
                          </div>
                        )}
                        {university.ranking_national && (
                          <div className="flex items-center gap-2">
                            <TrophyIcon className="w-4 h-4 text-yellow-500" />
                            <span>Рейтинг: #{university.ranking_national}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        ) : (
          /* Comparison Results */
          <div className="animate-fadeIn">
            <div className="mb-6">
              <button
                onClick={resetComparison}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--surface-color)] border border-[rgba(99,102,241,0.2)] hover:bg-[var(--surface-light)] transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5" />
                <span>Вернуться к выбору</span>
              </button>
            </div>

            <div className="card-neon overflow-hidden">
              <div className="overflow-x-auto">
                <table className="table-neon min-w-[800px]">
                  <thead>
                    <tr className="bg-gradient-to-r from-pink-500/20 to-purple-600/20">
                      <th className="text-left">Характеристика</th>
                      {comparisonData.universities.map(uni => (
                        <th key={uni.id} className="text-left">
                          <span className="gradient-text">{uni.name}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <MapPinIcon className="w-5 h-5 text-[var(--primary-color)]" />
                          Город
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>{uni.city || '—'}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <UsersIcon className="w-5 h-5 text-green-500" />
                          Студенты
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>
                          {uni.student_count?.toLocaleString() || '—'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <AcademicCapIcon className="w-5 h-5 text-purple-500" />
                          Преподаватели
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>
                          {uni.faculty_count?.toLocaleString() || '—'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-5 h-5 text-orange-500" />
                          Год основания
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>{uni.founded_year || '—'}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <TrophyIcon className="w-5 h-5 text-yellow-500" />
                          Рейтинг
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>
                          {uni.ranking_national ? (
                            <span className="tag">#{uni.ranking_national}</span>
                          ) : '—'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">
                        <div className="flex items-center gap-2">
                          <ScaleIcon className="w-5 h-5 text-pink-500" />
                          Программ
                        </div>
                      </td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>{uni.programs_count || 0}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="font-semibold">Веб-сайт</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id}>
                          {uni.website ? (
                            <a 
                              href={uni.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--primary-color)] hover:underline"
                            >
                              Перейти
                              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                            </a>
                          ) : '—'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
