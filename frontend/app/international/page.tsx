'use client'

import { useState, useEffect } from 'react'
import { internationalAPI, universitiesAPI } from '@/lib/api'
import { GlobeAltIcon } from '@heroicons/react/24/outline'

interface Partnership {
  id: number
  university_id: number
  partner_university_name: string
  partner_country?: string
  partner_website?: string
  partnership_type?: string
  description?: string
  exchange_duration?: string
}

interface University {
  id: number
  name: string
}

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
      
      // Fetch partnerships
      const params = countryFilter ? { partner_country: countryFilter } : {}
      const partnershipsResponse = await internationalAPI.getAll(params)
      setPartnerships(partnershipsResponse.data)
      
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

  const fetchCountries = async () => {
    try {
      const response = await internationalAPI.getCountries()
      setCountries(response.data)
    } catch (error) {
      console.error('Error fetching countries:', error)
    }
  }

  const getPartnershipTypeLabel = (type?: string) => {
    switch (type) {
      case 'exchange':
        return 'Обмен студентами'
      case 'research':
        return 'Научное сотрудничество'
      case 'dual_degree':
        return 'Двойной диплом'
      default:
        return 'Партнерство'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full mb-4">
            <GlobeAltIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Международное сотрудничество
          </h1>
          <p className="text-lg text-gray-600">
            Программы обмена и партнерские университеты по всему миру
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 bg-white p-4 rounded-lg shadow-md">
          <div className="flex flex-wrap gap-4 items-center">
            <label className="text-gray-700 font-semibold">Страна:</label>
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Все страны</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Загрузка партнерств...</p>
          </div>
        )}

        {/* Partnerships Grid */}
        {!loading && partnerships.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <GlobeAltIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">Партнерства не найдены</p>
            <p className="text-gray-500 mt-2">Попробуйте изменить фильтры</p>
          </div>
        )}

        {!loading && partnerships.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerships.map(partnership => (
              <div
                key={partnership.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {partnership.partner_university_name}
                    </h3>
                    <p className="text-blue-600 font-semibold text-sm mb-2">
                      {universities[partnership.university_id]?.name || 'Университет'}
                    </p>
                  </div>
                  {partnership.partner_country && (
                    <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-2">
                      🌍 {partnership.partner_country}
                    </span>
                  )}
                </div>

                {partnership.partnership_type && (
                  <div className="mb-3">
                    <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      {getPartnershipTypeLabel(partnership.partnership_type)}
                    </span>
                  </div>
                )}

                {partnership.description && (
                  <p className="text-gray-600 mb-4 text-sm">
                    {partnership.description}
                  </p>
                )}

                <div className="space-y-2 text-sm text-gray-600">
                  {partnership.exchange_duration && (
                    <p>⏱️ Продолжительность: {partnership.exchange_duration}</p>
                  )}
                  {partnership.partner_website && (
                    <a
                      href={partnership.partner_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline block"
                    >
                      🔗 Веб-сайт партнера
                    </a>
                  )}
                </div>

                <button className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-2 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all">
                  Подробнее о программе
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


