'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  AcademicCapIcon, 
  BuildingLibraryIcon, 
  DocumentCheckIcon,
  GlobeAltIcon,
  ScaleIcon,
  CubeIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  const features = [
    {
      id: 1,
      title: 'Об университете',
      description: 'Информация о миссии, истории, лидерстве и достижениях университета',
      icon: BuildingLibraryIcon,
      color: 'bg-blue-500',
      link: '/universities'
    },
    {
      id: 2,
      title: 'Академ. программы',
      description: 'Перечень и подробная информация о предлагаемых университетом учебных программах',
      icon: AcademicCapIcon,
      color: 'bg-purple-500',
      link: '/programs'
    },
    {
      id: 3,
      title: 'Приём и поступление',
      description: 'Требования к поступлению, процедуры подачи заявлений, сроки, стипендии',
      icon: DocumentCheckIcon,
      color: 'bg-green-500',
      link: '/admissions'
    },
    {
      id: 4,
      title: '3D-тур',
      description: 'Виртуальное путешествие для исследования университетского кампуса',
      icon: CubeIcon,
      color: 'bg-orange-500',
      link: '/tours'
    },
    {
      id: 5,
      title: 'Международное сотрудничество',
      description: 'Программы обмена, партнерские университеты и возможности для студентов',
      icon: GlobeAltIcon,
      color: 'bg-indigo-500',
      link: '/international'
    },
    {
      id: 6,
      title: 'Функция сравнения',
      description: 'Возможность сравнивать вузы и их конкретные академические программы',
      icon: ScaleIcon,
      color: 'bg-pink-500',
      link: '/comparison'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              DataHub ВУЗ-ов "РК"
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Общий каталог университетов Республики Казахстан
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link 
                href="/universities" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Посмотреть университеты
              </Link>
              <Link 
                href="/ai-assistant" 
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <SparklesIcon className="w-5 h-5" />
                AI-Ассистент
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Наши возможности
            </h2>
            <p className="text-xl text-gray-600">
              Все что нужно для выбора университета в одном месте
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={feature.link}>
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full">
                    <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {feature.id}. {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <SparklesIcon className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">
              AI-ассистент поможет выбрать университет
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Просто опишите ваши требования, и наш умный помощник подберет идеальный вариант
            </p>
            <Link 
              href="/ai-assistant" 
              className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-all transform hover:scale-105"
            >
              Начать общение с AI
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '120+', label: 'Университетов' },
              { number: '500+', label: 'Программ' },
              { number: '50+', label: 'Городов' },
              { number: '100%', label: 'Бесплатно' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6"
              >
                <div className="text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


