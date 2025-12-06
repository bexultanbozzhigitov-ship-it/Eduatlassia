'use client'

import { useState, useEffect } from 'react'
import { internationalAPI, universitiesAPI, Partnership, University } from '@/lib/api'
import { 
  GlobeAltIcon, 
  AcademicCapIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  BuildingLibraryIcon,
  AdjustmentsHorizontalIcon,
  ArrowRightIcon,
  UserGroupIcon,
  BeakerIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function InternationalPage() {
  const [partnerships, setPartnerships] = useState<Partnership[]>([])
  const [universities, setUniversities] = useState<Record<number, University>>({})
  const [loading, setLoading] = useState(true)
  const [countryFilter, setCountryFilter] = useState('')
  const [countries, setCountries] = useState<string[]>([])

  useEffect(() => {
    fetchData()
    fetchCountries()
  }, [countryFilter])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const params = countryFilter ? { partner_country: countryFilter } : {}
      const partnershipsResponse = await internationalAPI.getAll(params)
      setPartnerships(partnershipsResponse.data)
      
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

  const fetchCountries = async () => {
    try {
      const response = await internationalAPI.getCountries()
      setCountries(response.data)
    } catch (error) {
      console.error('Error fetching countries:', error)
    }
  }

  const getPartnershipTypeInfo = (type?: string) => {
    switch (type) {
      case 'exchange':
        return { label: 'Обмен студентами', icon: UserGroupIcon, color: 'from-blue-500 to-cyan-500' }
      case 'research':
        return { label: 'Научное сотрудничество', icon: BeakerIcon, color: 'from-purple-500 to-pink-500' }
      case 'dual_degree':
        return { label: 'Двойной диплом', icon: DocumentDuplicateIcon, color: 'from-orange-500 to-red-500' }
      default:
        return { label: 'Партнерство', icon: GlobeAltIcon, color: 'from-indigo-500 to-purple-500' }
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 glow">
            <GlobeAltIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            <span className="gradient-text">Международное</span> сотрудничество
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Программы обмена и партнерские университеты по всему миру
          </p>
        </div>

        {/* Filters */}
        <div className="card-neon p-6 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-4">
            <AdjustmentsHorizontalIcon className="w-6 h-6 text-[var(--primary-color)]" />
            <h2 className="text-xl font-bold">Фильтры</h2>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-[var(--text-secondary)]">Страна партнера:</label>
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="select-neon min-w-[200px]"
            >
              <option value="">Все страны</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 text-[var(--text-secondary)]">
          Найдено: <strong className="text-[var(--text-color)]">{partnerships.length}</strong> партнёрств
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card-neon p-6">
                <div className="flex justify-between mb-4">
                  <div className="space-y-3 flex-1">
                    <div className="h-6 skeleton w-3/4" />
                    <div className="h-4 skeleton w-1/2" />
                  </div>
                  <div className="h-8 w-24 skeleton rounded-full" />
                </div>
                <div className="h-16 skeleton mb-4" />
                <div className="h-10 skeleton w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && partnerships.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--surface-light)] flex items-center justify-center">
              <GlobeAltIcon className="w-12 h-12 text-[var(--text-secondary)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Партнёрства не найдены</h3>
            <p className="text-[var(--text-secondary)] mb-6">Попробуйте изменить фильтры поиска</p>
            <button 
              onClick={() => setCountryFilter('')}
              className="btn-neon"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Partnerships Grid */}
        {!loading && partnerships.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerships.map((partnership, index) => {
              const typeInfo = getPartnershipTypeInfo(partnership.partnership_type)
              const TypeIcon = typeInfo.icon
              
              return (
                <div
                  key={partnership.id}
                  className="card-neon p-6 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold gradient-text mb-2">
                        {partnership.partner_university_name}
                      </h3>
                      <Link 
                        href={`/universities/${partnership.university_id}`}
                        className="flex items-center gap-2 text-[var(--primary-color)] text-sm hover:underline"
                      >
                        <BuildingLibraryIcon className="w-4 h-4" />
                        {universities[partnership.university_id]?.name || 'Университет'}
                      </Link>
                    </div>
                    {partnership.partner_country && (
                      <span className="tag flex items-center gap-2">
                        <span className="text-lg">🌍</span>
                        {partnership.partner_country}
                      </span>
                    )}
                  </div>

                  {/* Partnership Type */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r ${typeInfo.color} text-white text-sm font-medium`}>
                      <TypeIcon className="w-4 h-4" />
                      {typeInfo.label}
                    </span>
                  </div>

                  {partnership.description && (
                    <p className="text-[var(--text-secondary)] mb-4 line-clamp-2">
                      {partnership.description}
                    </p>
                  )}

                  <div className="space-y-2 text-sm text-[var(--text-secondary)] mb-4">
                    {partnership.exchange_duration && (
                      <div className="flex items-center gap-2">
                        <ClockIcon className="w-4 h-4" />
                        <span>Продолжительность: {partnership.exchange_duration}</span>
                      </div>
                    )}
                    {partnership.partner_website && (
                      <a
                        href={partnership.partner_website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[var(--primary-color)] hover:underline"
                      >
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                        Сайт партнера
                      </a>
                    )}
                  </div>

                  <button className="w-full btn-neon justify-center">
                    <span>Подробнее о программе</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
