'use client'

import { useState, useEffect } from 'react'
import { admissionsAPI, universitiesAPI } from '@/lib/api'
import { DocumentCheckIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'

interface Admission {
  id: number
  university_id: number
  academic_year: string
  application_start_date?: string
  application_deadline?: string
  admission_office_email?: string
  admission_office_phone?: string
}

interface University {
  id: number
  name: string
}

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
      
      // Fetch admissions
      const admissionsResponse = await admissionsAPI.getAll()
      setAdmissions(admissionsResponse.data)
      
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

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mb-4">
            <DocumentCheckIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Приём и поступление
          </h1>
          <p className="text-lg text-gray-600">
            Информация о поступлении в университеты Казахстана
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <CalendarIcon className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Сроки подачи</h3>
            <p className="text-gray-600">
              Узнайте дедлайны подачи документов в каждый университет
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <DocumentCheckIcon className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Требования</h3>
            <p className="text-gray-600">
              Список необходимых документов и требований к поступающим
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <CurrencyDollarIcon className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Гранты и стипендии</h3>
            <p className="text-gray-600">
              Информация о доступных грантах и финансовой поддержке
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Загрузка информации...</p>
          </div>
        )}

        {/* Admissions List */}
        {!loading && admissions.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <DocumentCheckIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">Информация о поступлении обновляется</p>
            <p className="text-gray-500 mt-2">Скоро здесь появятся актуальные данные</p>
          </div>
        )}

        {!loading && admissions.length > 0 && (
          <div className="space-y-6">
            {admissions.map(admission => (
              <div
                key={admission.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {universities[admission.university_id]?.name || 'Университет'}
                    </h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {admission.academic_year}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  {/* Dates */}
                  {(admission.application_start_date || admission.application_deadline) && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-green-600" />
                        Сроки подачи
                      </h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        {admission.application_start_date && (
                          <p>Начало: {new Date(admission.application_start_date).toLocaleDateString('ru-RU')}</p>
                        )}
                        {admission.application_deadline && (
                          <p>Дедлайн: {new Date(admission.application_deadline).toLocaleDateString('ru-RU')}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Contact */}
                  {(admission.admission_office_email || admission.admission_office_phone) && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Контакты приемной комиссии</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        {admission.admission_office_email && (
                          <p>📧 {admission.admission_office_email}</p>
                        )}
                        {admission.admission_office_phone && (
                          <p>📞 {admission.admission_office_phone}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <button className="mt-6 px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all">
                  Подробная информация
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


