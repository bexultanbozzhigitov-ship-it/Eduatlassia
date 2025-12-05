'use client'

import { useState, useEffect } from 'react'
import { universitiesAPI, comparisonAPI } from '@/lib/api'
import { ScaleIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface University {
  id: number
  name: string
  city?: string
  student_count?: number
  faculty_count?: number
  founded_year?: number
  ranking_national?: number
  logo_url?: string
}

interface ComparisonData {
  universities: any[]
  comparison: any
}

export default function ComparisonPage() {
  const [universities, setUniversities] = useState<University[]>([])
  const [selectedUniversities, setSelectedUniversities] = useState<number[]>([])
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUniversities()
  }, [])

  const fetchUniversities = async () => {
    try {
      const response = await universitiesAPI.getAll({ limit: 100 })
      setUniversities(response.data)
    } catch (error) {
      console.error('Error fetching universities:', error)
    }
  }

  const toggleUniversity = (id: number) => {
    if (selectedUniversities.includes(id)) {
      setSelectedUniversities(selectedUniversities.filter(uid => uid !== id))
    } else {
      if (selectedUniversities.length < 5) {
        setSelectedUniversities([...selectedUniversities, id])
      } else {
        alert('Можно сравнить максимум 5 университетов')
      }
    }
  }

  const handleCompare = async () => {
    if (selectedUniversities.length < 2) {
      alert('Выберите минимум 2 университета для сравнения')
      return
    }

    setLoading(true)
    try {
      const response = await comparisonAPI.compareUniversities(selectedUniversities)
      setComparisonData(response.data)
    } catch (error) {
      console.error('Error comparing universities:', error)
      alert('Ошибка при сравнении университетов')
    } finally {
      setLoading(false)
    }
  }

  const resetComparison = () => {
    setComparisonData(null)
    setSelectedUniversities([])
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full mb-4">
            <ScaleIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Сравнение университетов
          </h1>
          <p className="text-lg text-gray-600">
            Выберите университеты для сравнения характеристик
          </p>
        </div>

        {!comparisonData ? (
          <>
            {/* Selected Universities */}
            {selectedUniversities.length > 0 && (
              <div className="mb-8 bg-white p-6 rounded-xl shadow-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    Выбрано: {selectedUniversities.length}/5
                  </h2>
                  <button
                    onClick={handleCompare}
                    disabled={selectedUniversities.length < 2}
                    className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Сравнить
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedUniversities.map(id => {
                    const uni = universities.find(u => u.id === id)
                    return uni ? (
                      <div
                        key={id}
                        className="flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full"
                      >
                        <span>{uni.name}</span>
                        <button
                          onClick={() => toggleUniversity(id)}
                          className="hover:bg-blue-200 rounded-full p-1"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* University Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {universities.map(university => (
                <div
                  key={university.id}
                  onClick={() => toggleUniversity(university.id)}
                  className={`bg-white rounded-xl p-6 shadow-md cursor-pointer transition-all ${
                    selectedUniversities.includes(university.id)
                      ? 'ring-4 ring-blue-500 transform scale-105'
                      : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {university.name}
                    </h3>
                    {selectedUniversities.includes(university.id) && (
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">✓</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>📍 {university.city}</p>
                    <p>👥 {university.student_count?.toLocaleString()} студентов</p>
                    <p>📅 Основан: {university.founded_year}</p>
                    {university.ranking_national && (
                      <p>🏆 Рейтинг: #{university.ranking_national}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Comparison Results */}
            <div className="mb-6">
              <button
                onClick={resetComparison}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
              >
                ← Вернуться к выбору
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-pink-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">Характеристика</th>
                      {comparisonData.universities.map(uni => (
                        <th key={uni.id} className="px-6 py-4 text-left">
                          {uni.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Город</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">{uni.city}</td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Количество студентов</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.student_count?.toLocaleString() || 'Н/Д'}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Количество преподавателей</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.faculty_count?.toLocaleString() || 'Н/Д'}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Год основания</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.founded_year || 'Н/Д'}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Национальный рейтинг</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.ranking_national ? `#${uni.ranking_national}` : 'Н/Д'}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Количество программ</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.programs_count || 0}
                        </td>
                      ))}
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Веб-сайт</td>
                      {comparisonData.universities.map(uni => (
                        <td key={uni.id} className="px-6 py-4">
                          {uni.website ? (
                            <a 
                              href={uni.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              Перейти
                            </a>
                          ) : 'Н/Д'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}


