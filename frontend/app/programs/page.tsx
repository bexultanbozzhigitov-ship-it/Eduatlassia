'use client'

import { useState, useEffect } from 'react'
import { programsAPI, universitiesAPI } from '@/lib/api'
import { AcademicCapIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface Program {
  id: number
  university_id: number
  name: string
  description?: string
  degree_type?: string
  duration_years?: number
  language?: string
  tuition_fee?: number
  grants_available?: number
}

interface University {
  id: number
  name: string
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [universities, setUniversities] = useState<Record<number, University>>({})
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [degreeFilter, setDegreeFilter] = useState('')

  useEffect(() => {
    fetchData()
  }, [degreeFilter])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch programs
      const params = degreeFilter ? { degree_type: degreeFilter } : {}
      const programsResponse = await programsAPI.getAll(params)
      setPrograms(programsResponse.data)
      
      // Fetch universities
      const universitiesResponse = await universitiesAPI.getAll({ limit: 100 })
      const uniMap: Record<number, University> = {}
      universitiesResponse.data.forEach((uni: University) => {
        uniMap[uni.id] = uni
      })
      setUniversities(uniMap)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchData()
      return
    }

    try {
      setLoading(true)
      const response = await programsAPI.search(searchQuery)
      setPrograms(response.data)
    } catch (error) {
      console.error('Error searching programs:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredPrograms = programs

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Академические программы
          </h1>
          <p className="text-xl text-gray-600">
            Найдите подходящую программу обучения
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Поиск программы..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>
            </div>

            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Все степени</option>
              <option value="Бакалавриат">Бакалавриат</option>
              <option value="Магистратура">Магистратура</option>
              <option value="Докторантура">Докторантура</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">Загрузка программ...</p>
          </div>
        )}

        {/* Programs Grid */}
        {!loading && filteredPrograms.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <AcademicCapIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">Программы не найдены</p>
            <p className="text-gray-500 mt-2">Попробуйте изменить параметры поиска</p>
          </div>
        )}

        {!loading && filteredPrograms.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPrograms.map(program => (
              <div
                key={program.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {program.name}
                    </h3>
                    <p className="text-blue-600 font-semibold">
                      {universities[program.university_id]?.name || 'Университет'}
                    </p>
                  </div>
                  {program.degree_type && (
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {program.degree_type}
                    </span>
                  )}
                </div>

                {program.description && (
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {program.description}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-4 text-sm">
                  {program.duration_years && (
                    <div>
                      <span className="text-gray-500">Продолжительность:</span>
                      <p className="font-semibold">{program.duration_years} лет</p>
                    </div>
                  )}
                  
                  {program.language && (
                    <div>
                      <span className="text-gray-500">Язык:</span>
                      <p className="font-semibold">{program.language}</p>
                    </div>
                  )}
                  
                  {program.tuition_fee && (
                    <div>
                      <span className="text-gray-500">Стоимость:</span>
                      <p className="font-semibold">{program.tuition_fee.toLocaleString()} ₸</p>
                    </div>
                  )}
                  
                  {program.grants_available && (
                    <div>
                      <span className="text-gray-500">Гранты:</span>
                      <p className="font-semibold">{program.grants_available} мест</p>
                    </div>
                  )}
                </div>

                <button className="mt-4 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all">
                  Подробнее
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


