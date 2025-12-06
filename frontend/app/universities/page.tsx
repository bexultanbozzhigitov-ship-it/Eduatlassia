'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { universitiesAPI, University } from '@/lib/api'
import { 
  BuildingLibraryIcon, 
  MapPinIcon, 
  UsersIcon,
  AcademicCapIcon,
  StarIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  ArrowRightIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'

export default function UniversitiesPage() {
  const [universities, setUniversities] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [cityFilter, setCityFilter] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  const cities = ['Астана', 'Алматы', 'Шымкент', 'Караганда', 'Актобе', 'Павлодар', 'Атырау']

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

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.preventDefault()
    e.stopPropagation()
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

  const filteredUniversities = universities.filter(uni => 
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.name_kz?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.name_en?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            Каталог <span className="gradient-text">университетов</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Исследуйте все университеты Казахстана с продвинутыми фильтрами и персонализированными рекомендациями
          </p>
        </div>

        {/* Filters */}
        <div className="card-neon p-6 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-6">
            <AdjustmentsHorizontalIcon className="w-6 h-6 text-[var(--primary-color)]" />
            <h2 className="text-xl font-bold">Фильтры поиска</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию..."
                className="input-neon pl-12 w-full"
              />
            </div>
            
            {/* City Filter */}
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="select-neon"
            >
              <option value="">Все города</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6 text-[var(--text-secondary)]">
          <span>Найдено: <strong className="text-[var(--text-color)]">{filteredUniversities.length}</strong> университетов</span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
        )}

        {/* Empty State */}
        {!loading && filteredUniversities.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--surface-light)] flex items-center justify-center">
              <BuildingLibraryIcon className="w-12 h-12 text-[var(--text-secondary)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Университеты не найдены</h3>
            <p className="text-[var(--text-secondary)] mb-6">Попробуйте изменить параметры поиска</p>
            <button 
              onClick={() => { setCityFilter(''); setSearchQuery(''); }}
              className="btn-neon"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Universities Grid */}
        {!loading && filteredUniversities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredUniversities.map((university, index) => (
              <Link
                key={university.id}
                href={`/universities/${university.id}`}
                className="card-neon overflow-hidden group animate-fadeIn"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-amber-500 to-yellow-600">
                  {(university.cover_image_url || university.logo_url) ? (
                    <img 
                      src={university.cover_image_url || university.logo_url} 
                      alt={university.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BuildingLibraryIcon className="w-20 h-20 text-white/50" />
                    </div>
                  )}
                  
                  {/* Rating Badge */}
                  {university.ranking_national && (
                    <div className="absolute top-4 right-4 badge">
                      <StarSolidIcon className="w-4 h-4 text-yellow-400" />
                      <span>#{university.ranking_national}</span>
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <button
                    onClick={(e) => toggleFavorite(e, university.id)}
                    className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      favorites.has(university.id)
                        ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white'
                        : 'bg-black/50 text-white hover:bg-black/70'
                    }`}
                  >
                    {favorites.has(university.id) ? (
                      <HeartSolidIcon className="w-5 h-5" />
                    ) : (
                      <HeartIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 gradient-text line-clamp-2 group-hover:opacity-80 transition-opacity">
                    {university.name}
                  </h3>
                  
                  {university.city && (
                    <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-4">
                      <MapPinIcon className="w-5 h-5 text-[var(--primary-color)]" />
                      <span>{university.city}</span>
                    </div>
                  )}

                  {university.description && (
                    <p className="text-[var(--text-secondary)] mb-5 line-clamp-2">
                      {university.description}
                    </p>
                  )}

                  {/* Stats */}
                  <div className="flex flex-wrap gap-3 mb-5">
                    {university.student_count && (
                      <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <UsersIcon className="w-4 h-4 text-green-500" />
                        <span>{university.student_count.toLocaleString()} студентов</span>
                      </div>
                    )}
                    {university.faculty_count && (
                      <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <AcademicCapIcon className="w-4 h-4 text-purple-500" />
                        <span>{university.faculty_count} преподавателей</span>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t border-[rgba(99,102,241,0.1)]">
                    <span className="flex items-center gap-2 text-[var(--primary-color)] font-semibold group-hover:gap-3 transition-all">
                      <span>Подробнее</span>
                      <ArrowRightIcon className="w-5 h-5" />
                    </span>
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
