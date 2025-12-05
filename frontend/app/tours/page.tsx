'use client'

import { useState, useEffect } from 'react'
import { toursAPI, universitiesAPI } from '@/lib/api'
import { CubeIcon, PlayIcon, EyeIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

interface Tour {
  id: number
  university_id: number
  name: string
  description?: string
  tour_type?: string
  tour_url?: string
  preview_image_url?: string
  duration_minutes?: number
  views_count: number
}

interface University {
  id: number
  name: string
}

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([])
  const [universities, setUniversities] = useState<Record<number, University>>({})
  const [loading, setLoading] = useState(true)
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch tours
      const toursResponse = await toursAPI.getAll()
      setTours(toursResponse.data)
      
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

  const getTourTypeLabel = (type?: string) => {
    switch (type) {
      case 'panorama':
        return '360° Панорама'
      case '3d_model':
        return '3D Модель'
      case 'video_tour':
        return 'Видео тур'
      default:
        return 'Виртуальный тур'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-full mb-4">
            <CubeIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            3D-туры по университетам
          </h1>
          <p className="text-lg text-gray-600">
            Виртуальное путешествие по кампусам университетов Казахстана
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            <p className="mt-4 text-gray-600">Загрузка туров...</p>
          </div>
        )}

        {/* Tours Grid */}
        {!loading && tours.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <CubeIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">Туры пока не добавлены</p>
            <p className="text-gray-500 mt-2">Скоро здесь появятся виртуальные туры по университетам</p>
          </div>
        )}

        {!loading && tours.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map(tour => (
              <div
                key={tour.id}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                {/* Preview Image */}
                <div className="relative h-48 bg-gradient-to-br from-orange-500 to-red-500 overflow-hidden">
                  {tour.preview_image_url && (
                    <img
                      src={tour.preview_image_url}
                      alt={tour.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setSelectedTour(tour)}
                      className="bg-white text-orange-600 p-4 rounded-full hover:bg-orange-50 transition-all transform hover:scale-110"
                    >
                      <PlayIcon className="w-8 h-8" />
                    </button>
                  </div>
                  
                  {/* Tour Type Badge */}
                  <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
                    {getTourTypeLabel(tour.tour_type)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {tour.name}
                  </h3>
                  
                  <p className="text-blue-600 font-semibold mb-2">
                    {universities[tour.university_id]?.name || 'Университет'}
                  </p>

                  {tour.description && (
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {tour.description}
                    </p>
                  )}

                  <div className="flex justify-between items-center text-sm text-gray-500">
                    {tour.duration_minutes && (
                      <span>⏱️ {tour.duration_minutes} мин</span>
                    )}
                    <span className="flex items-center gap-1">
                      <EyeIcon className="w-4 h-4" />
                      {tour.views_count}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedTour(tour)}
                    className="mt-4 w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
                  >
                    Начать тур
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tour Modal */}
        {selectedTour && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedTour.name}
                    </h2>
                    <p className="text-blue-600">
                      {universities[selectedTour.university_id]?.name}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedTour(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <span className="text-2xl">×</span>
                  </button>
                </div>

                {/* Tour Content */}
                <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center">
                  {selectedTour.tour_url ? (
                    <iframe
                      src={selectedTour.tour_url}
                      className="w-full h-full rounded-lg"
                      allowFullScreen
                    />
                  ) : (
                    <div className="text-center text-gray-600">
                      <CubeIcon className="w-16 h-16 mx-auto mb-4" />
                      <p>3D тур будет доступен в ближайшее время</p>
                    </div>
                  )}
                </div>

                {selectedTour.description && (
                  <p className="mt-4 text-gray-600">
                    {selectedTour.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}


