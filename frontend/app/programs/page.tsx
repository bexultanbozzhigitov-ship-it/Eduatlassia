'use client'

import { useState, useEffect } from 'react'
import { programsAPI, universitiesAPI, Program, University } from '@/lib/api'
import { 
  AcademicCapIcon, 
  MagnifyingGlassIcon,
  ClockIcon,
  LanguageIcon,
  CurrencyDollarIcon,
  SparklesIcon,
  BuildingLibraryIcon,
  AdjustmentsHorizontalIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [universities, setUniversities] = useState<Record<number, University>>({})
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [degreeFilter, setDegreeFilter] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')

  const degreeTypes = ['Бакалавриат', 'Магистратура', 'Докторантура', 'MBA']

  useEffect(() => {
    fetchData()
  }, [degreeFilter])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const params = degreeFilter ? { degree_type: degreeFilter } : {}
      const programsResponse = await programsAPI.getAll(params)
      setPrograms(programsResponse.data)
      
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

  const filteredPrograms = programs.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            Академические <span className="gradient-text">программы</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Сравните программы бакалавриата, магистратуры и докторантуры в ведущих университетах Казахстана
          </p>
        </div>

        {/* Filters */}
        <div className="card-neon p-6 mb-10 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-6">
            <AdjustmentsHorizontalIcon className="w-6 h-6 text-[var(--primary-color)]" />
            <h2 className="text-xl font-bold">Поиск и фильтры</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Поиск программы..."
                className="input-neon pl-12 w-full"
              />
            </div>
            
            {/* Degree Filter */}
            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="select-neon"
            >
              <option value="">Все степени</option>
              {degreeTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6 text-[var(--text-secondary)]">
          <span>Найдено: <strong className="text-[var(--text-color)]">{filteredPrograms.length}</strong> программ</span>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--surface-light)]'}`}
            >
              Сетка
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--surface-light)]'}`}
            >
              Таблица
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card-neon p-6">
                <div className="flex justify-between mb-4">
                  <div className="flex-1 space-y-3">
                    <div className="h-6 skeleton w-3/4" />
                    <div className="h-4 skeleton w-1/2" />
                  </div>
                  <div className="h-8 w-24 skeleton rounded-full" />
                </div>
                <div className="h-16 skeleton mb-4" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-12 skeleton" />
                  <div className="h-12 skeleton" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredPrograms.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--surface-light)] flex items-center justify-center">
              <AcademicCapIcon className="w-12 h-12 text-[var(--text-secondary)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Программы не найдены</h3>
            <p className="text-[var(--text-secondary)] mb-6">Попробуйте изменить параметры поиска</p>
            <button 
              onClick={() => { setDegreeFilter(''); setSearchQuery(''); }}
              className="btn-neon"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Grid View */}
        {!loading && filteredPrograms.length > 0 && viewMode === 'grid' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPrograms.map((program, index) => (
              <div
                key={program.id}
                className="card-neon p-6 group animate-fadeIn"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 gradient-text">
                      {program.name}
                    </h3>
                    <Link 
                      href={`/universities/${program.university_id}`}
                      className="flex items-center gap-2 text-[var(--primary-color)] hover:underline"
                    >
                      <BuildingLibraryIcon className="w-4 h-4" />
                      {universities[program.university_id]?.name || 'Университет'}
                    </Link>
                  </div>
                  {program.degree_type && (
                    <span className="tag">
                      {program.degree_type}
                    </span>
                  )}
                </div>

                {program.description && (
                  <p className="text-[var(--text-secondary)] mb-6 line-clamp-2">
                    {program.description}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {program.duration_years && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.1)] flex items-center justify-center">
                        <ClockIcon className="w-5 h-5 text-[var(--primary-color)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--text-secondary)]">Длительность</p>
                        <p className="font-semibold">{program.duration_years} года</p>
                      </div>
                    </div>
                  )}
                  
                  {program.language && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.1)] flex items-center justify-center">
                        <LanguageIcon className="w-5 h-5 text-[var(--primary-color)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--text-secondary)]">Язык</p>
                        <p className="font-semibold">{program.language}</p>
                      </div>
                    </div>
                  )}
                  
                  {program.tuition_fee && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.1)] flex items-center justify-center">
                        <CurrencyDollarIcon className="w-5 h-5 text-[var(--primary-color)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--text-secondary)]">Стоимость</p>
                        <p className="font-semibold">{program.tuition_fee.toLocaleString()} ₸</p>
                      </div>
                    </div>
                  )}
                  
                  {program.grants_available && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.1)] flex items-center justify-center">
                        <SparklesIcon className="w-5 h-5 text-[var(--primary-color)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--text-secondary)]">Гранты</p>
                        <p className="font-semibold">{program.grants_available} мест</p>
                      </div>
                    </div>
                  )}
                </div>

                <button className="w-full btn-neon justify-center">
                  <span>Подать заявку</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Table View */}
        {!loading && filteredPrograms.length > 0 && viewMode === 'table' && (
          <div className="card-neon overflow-hidden animate-fadeIn">
            <div className="overflow-x-auto">
              <table className="table-neon min-w-[900px]">
                <thead>
                  <tr>
                    <th>Программа</th>
                    <th>Университет</th>
                    <th>Степень</th>
                    <th>Длительность</th>
                    <th>Стоимость</th>
                    <th>Язык</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrograms.map((program) => (
                    <tr key={program.id}>
                      <td>
                        <span className="font-semibold">{program.name}</span>
                      </td>
                      <td>
                        <Link 
                          href={`/universities/${program.university_id}`}
                          className="text-[var(--primary-color)] hover:underline"
                        >
                          {universities[program.university_id]?.name || '—'}
                        </Link>
                      </td>
                      <td>
                        {program.degree_type && (
                          <span className="tag text-xs">{program.degree_type}</span>
                        )}
                      </td>
                      <td>{program.duration_years ? `${program.duration_years} года` : '—'}</td>
                      <td>{program.tuition_fee ? `${program.tuition_fee.toLocaleString()} ₸` : '—'}</td>
                      <td>{program.language || '—'}</td>
                      <td>
                        <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all">
                          Подать заявку
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
