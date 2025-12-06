'use client'

import { useState, useEffect } from 'react'
import { toursAPI, universitiesAPI, Tour, University } from '@/lib/api'
import { 
  CubeIcon, 
  PlayIcon, 
  EyeIcon,
  ClockIcon,
  XMarkIcon,
  BuildingLibraryIcon,
  VideoCameraIcon,
  ViewfinderCircleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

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
      
      const toursResponse = await toursAPI.getAll()
      setTours(toursResponse.data)
      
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

  const getTourTypeInfo = (type?: string) => {
    switch (type) {
      case 'panorama':
        return { label: '360° Панорама', icon: ViewfinderCircleIcon, color: 'from-orange-500 to-red-500' }
      case '3d_model':
        return { label: '3D Модель', icon: CubeIcon, color: 'from-purple-500 to-pink-500' }
      case 'video_tour':
        return { label: 'Видео тур', icon: VideoCameraIcon, color: 'from-blue-500 to-cyan-500' }
      default:
        return { label: 'Виртуальный тур', icon: CubeIcon, color: 'from-indigo-500 to-purple-500' }
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-6 glow">
            <CubeIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            3D-<span className="gradient-text">туры</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Виртуальное путешествие по кампусам университетов Казахстана
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-neon overflow-hidden">
                <div className="h-48 skeleton" />
                <div className="p-6 space-y-4">
                  <div className="h-6 skeleton w-3/4" />
                  <div className="h-4 skeleton w-1/2" />
                  <div className="h-16 skeleton" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && tours.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--surface-light)] flex items-center justify-center">
              <CubeIcon className="w-12 h-12 text-[var(--text-secondary)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Туры появятся скоро</h3>
            <p className="text-[var(--text-secondary)]">Мы работаем над добавлением виртуальных туров по университетам</p>
          </div>
        )}

        {/* Tours Grid */}
        {!loading && tours.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour, index) => {
              const typeInfo = getTourTypeInfo(tour.tour_type)
              const TypeIcon = typeInfo.icon
              
              return (
                <div
                  key={tour.id}
                  className="card-neon overflow-hidden group animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Preview Image */}
                  <div className={`relative h-48 bg-gradient-to-br ${typeInfo.color} overflow-hidden`}>
                    {tour.preview_image_url && (
                      <img
                        src={tour.preview_image_url}
                        alt={tour.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={() => setSelectedTour(tour)}
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all"
                      >
                        <PlayIcon className="w-8 h-8 text-white ml-1" />
                      </button>
                    </div>
                    
                    {/* Tour Type Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="badge bg-white/90 text-gray-800">
                        <TypeIcon className="w-4 h-4" />
                        {typeInfo.label}
                      </span>
                    </div>

                    {/* Views Count */}
                    <div className="absolute bottom-4 right-4">
                      <span className="badge">
                        <EyeIcon className="w-4 h-4" />
                        {tour.views_count}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 gradient-text">
                      {tour.name}
                    </h3>
                    
                    <Link 
                      href={`/universities/${tour.university_id}`}
                      className="flex items-center gap-2 text-[var(--primary-color)] hover:underline mb-4"
                    >
                      <BuildingLibraryIcon className="w-4 h-4" />
                      {universities[tour.university_id]?.name || 'Университет'}
                    </Link>

                    {tour.description && (
                      <p className="text-[var(--text-secondary)] mb-4 line-clamp-2">
                        {tour.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
                      {tour.duration_minutes && (
                        <span className="flex items-center gap-2">
                          <ClockIcon className="w-4 h-4" />
                          {tour.duration_minutes} мин
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedTour(tour)}
                      className="mt-4 w-full btn-neon justify-center"
                    >
                      <PlayIcon className="w-5 h-5" />
                      <span>Начать тур</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Tour Modal */}
        {selectedTour && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="card-neon max-w-6xl w-full max-h-[90vh] overflow-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold gradient-text mb-2">
                      {selectedTour.name}
                    </h2>
                    <Link 
                      href={`/universities/${selectedTour.university_id}`}
                      className="text-[var(--primary-color)] hover:underline"
                    >
                      {universities[selectedTour.university_id]?.name}
                    </Link>
                  </div>
                  <button
                    onClick={() => setSelectedTour(null)}
                    className="w-10 h-10 rounded-xl bg-[var(--surface-light)] flex items-center justify-center hover:bg-[rgba(99,102,241,0.2)] transition-colors"
                  >
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>

                {/* Tour Content */}
                <div className="rounded-xl overflow-hidden aspect-video bg-[var(--surface-light)]">
                  {selectedTour.tour_url ? (
                    <iframe
                      src={selectedTour.tour_url}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-[var(--text-secondary)]">
                      <CubeIcon className="w-20 h-20 mb-4" />
                      <p className="text-lg">3D тур будет доступен в ближайшее время</p>
                    </div>
                  )}
                </div>

                {selectedTour.description && (
                  <p className="mt-6 text-[var(--text-secondary)]">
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
