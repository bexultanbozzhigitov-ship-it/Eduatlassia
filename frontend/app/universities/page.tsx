'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { universitiesAPI } from '@/lib/api'
import { 
  BuildingLibraryIcon, 
  MapPinIcon, 
  UsersIcon,
  AcademicCapIcon 
} from '@heroicons/react/24/outline'

interface University {
  id: number
  name: string
  name_kz?: string
  name_en?: string
  description?: string
  city?: string
  student_count?: number
  faculty_count?: number
  ranking_national?: number
  logo_url?: string
  cover_image_url?: string
}

export default function UniversitiesPage() {
  const [universities, setUniversities] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [cityFilter, setCityFilter] = useState('')

  useEffect(() => {
    fetchUniversities()
  }, [cityFilter])

  const fetchUniversities = async () => {
    try {
      setLoading(true)
      const params = cityFilter ? { city: cityFilter } : {}
      const response = await universitiesAPI.getAll(params)
      setUniversities(response.data)
    } catch (error) {
      console.error('Error fetching universities:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Университеты Казахстана
          </h1>
          <p className="text-xl text-gray-600">
            Выберите университет для подробной информации
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 bg-white p-4 rounded-lg shadow-md">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-gray-700 font-semibold">Город:</label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Все города</option>
              <option value="Астана">Астана</option>
              <option value="Алматы">Алматы</option>
              <option value="Шымкент">Шымкент</option>
              <option value="Караганда">Караганда</option>
              <option value="Актобе">Актобе</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Загрузка университетов...</p>
          </div>
        )}

        {/* Universities Grid */}
        {!loading && universities.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <BuildingLibraryIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">Университеты не найдены</p>
            <p className="text-gray-500 mt-2">Попробуйте изменить фильтры</p>
          </div>
        )}

        {!loading && universities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((university) => (
              <Link
                key={university.id}
                href={`/universities/${university.id}`}
                className="block"
              >
                <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden h-full">
                  {/* Cover Image */}
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative">
                    {university.cover_image_url && (
                      <img 
                        src={university.cover_image_url} 
                        alt={university.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {university.ranking_national && (
                      <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 font-bold px-3 py-1 rounded-full">
                        #{university.ranking_national}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {university.name}
                    </h3>
                    
                    {university.description && (
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {university.description}
                      </p>
                    )}

                    <div className="space-y-2 text-sm text-gray-600">
                      {university.city && (
                        <div className="flex items-center gap-2">
                          <MapPinIcon className="w-5 h-5 text-blue-500" />
                          {university.city}
                        </div>
                      )}
                      
                      {university.student_count && (
                        <div className="flex items-center gap-2">
                          <UsersIcon className="w-5 h-5 text-green-500" />
                          {university.student_count.toLocaleString()} студентов
                        </div>
                      )}
                      
                      {university.faculty_count && (
                        <div className="flex items-center gap-2">
                          <AcademicCapIcon className="w-5 h-5 text-purple-500" />
                          {university.faculty_count} преподавателей
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


