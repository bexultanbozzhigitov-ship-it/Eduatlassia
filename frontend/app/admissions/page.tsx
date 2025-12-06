'use client'

import { useState, useEffect } from 'react'
import { admissionsAPI, universitiesAPI, Admission, University } from '@/lib/api'
import { 
  DocumentCheckIcon, 
  CalendarIcon, 
  CurrencyDollarIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingLibraryIcon,
  ClockIcon,
  ArrowRightIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function AdmissionsPage() {
  const [admissions, setAdmissions] = useState<Admission[]>([])
  const [universities, setUniversities] = useState<Record<number, University>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const admissionsResponse = await admissionsAPI.getAll()
      setAdmissions(admissionsResponse.data)
      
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

  const infoCards = [
    {
      icon: CalendarIcon,
      title: 'Сроки подачи',
      description: 'Узнайте дедлайны подачи документов в каждый университет',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: DocumentCheckIcon,
      title: 'Требования',
      description: 'Список необходимых документов и требований к поступающим',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Гранты и стипендии',
      description: 'Информация о доступных грантах и финансовой поддержке',
      color: 'from-purple-500 to-pink-600'
    }
  ]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl mb-6 glow">
            <DocumentCheckIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
            Приём и <span className="gradient-text">поступление</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Вся информация о поступлении в университеты Казахстана в одном месте
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {infoCards.map((card, index) => (
            <div 
              key={index}
              className="card-neon p-6 group animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <card.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-[var(--text-secondary)]">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-neon p-6">
                <div className="flex justify-between mb-4">
                  <div className="space-y-3">
                    <div className="h-6 skeleton w-64" />
                    <div className="h-4 skeleton w-32" />
                  </div>
                  <div className="h-8 w-24 skeleton rounded-full" />
                </div>
                <div className="grid grid-cols-2 gap-6 mt-6">
                  <div className="h-20 skeleton" />
                  <div className="h-20 skeleton" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && admissions.length === 0 && (
          <div className="text-center py-20 animate-fadeIn">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[var(--surface-light)] flex items-center justify-center">
              <InformationCircleIcon className="w-12 h-12 text-[var(--text-secondary)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Информация обновляется</h3>
            <p className="text-[var(--text-secondary)]">Скоро здесь появятся актуальные данные о поступлении</p>
          </div>
        )}

        {/* Admissions List */}
        {!loading && admissions.length > 0 && (
          <div className="space-y-6">
            {admissions.map((admission, index) => (
              <div
                key={admission.id}
                className="card-neon p-6 animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                  <div>
                    <Link 
                      href={`/universities/${admission.university_id}`}
                      className="flex items-center gap-2 text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
                    >
                      <BuildingLibraryIcon className="w-6 h-6" />
                      {universities[admission.university_id]?.name || 'Университет'}
                    </Link>
                    <span className="inline-block mt-2 tag">
                      {admission.academic_year}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Dates */}
                  {(admission.application_start_date || admission.application_deadline) && (
                    <div className="p-4 rounded-xl bg-[var(--surface-light)]">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-emerald-500" />
                        Сроки подачи документов
                      </h4>
                      <div className="space-y-2">
                        {admission.application_start_date && (
                          <div className="flex items-center gap-3">
                            <ClockIcon className="w-4 h-4 text-[var(--text-secondary)]" />
                            <span className="text-[var(--text-secondary)]">Начало:</span>
                            <span className="font-semibold">
                              {new Date(admission.application_start_date).toLocaleDateString('ru-RU', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                        )}
                        {admission.application_deadline && (
                          <div className="flex items-center gap-3">
                            <ClockIcon className="w-4 h-4 text-[var(--text-secondary)]" />
                            <span className="text-[var(--text-secondary)]">Дедлайн:</span>
                            <span className="font-semibold text-red-400">
                              {new Date(admission.application_deadline).toLocaleDateString('ru-RU', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Contact */}
                  {(admission.admission_office_email || admission.admission_office_phone) && (
                    <div className="p-4 rounded-xl bg-[var(--surface-light)]">
                      <h4 className="font-semibold mb-3">Приёмная комиссия</h4>
                      <div className="space-y-2">
                        {admission.admission_office_email && (
                          <a 
                            href={`mailto:${admission.admission_office_email}`}
                            className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                          >
                            <EnvelopeIcon className="w-5 h-5" />
                            {admission.admission_office_email}
                          </a>
                        )}
                        {admission.admission_office_phone && (
                          <a 
                            href={`tel:${admission.admission_office_phone}`}
                            className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                          >
                            <PhoneIcon className="w-5 h-5" />
                            {admission.admission_office_phone}
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-[rgba(99,102,241,0.1)] flex justify-end">
                  <button className="btn-neon">
                    <span>Подробная информация</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
