'use client'

import Link from 'next/link'
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  HomeIcon,
  BuildingLibraryIcon,
  AcademicCapIcon,
  SparklesIcon,
  QuestionMarkCircleIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: 'telegram', href: '#', label: 'Telegram' },
    { icon: 'instagram', href: '#', label: 'Instagram' },
    { icon: 'youtube', href: '#', label: 'YouTube' },
  ]

  return (
    <footer className="relative bg-[var(--surface-color)] border-t border-[rgba(212,160,74,0.1)] overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <img 
                src="/logo.png" 
                alt="EduAtlassia" 
                className="h-16 w-auto group-hover:scale-105 transition-transform"
              />
            </Link>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              Интеллектуальный каталог университетов Казахстана с AI-помощником для подбора идеального образования.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  className="w-11 h-11 rounded-full bg-[rgba(212,160,74,0.1)] border border-[rgba(212,160,74,0.3)] flex items-center justify-center text-[var(--primary-color)] hover:bg-gradient-to-br hover:from-amber-500 hover:to-yellow-500 hover:text-gray-900 hover:-translate-y-1 hover:shadow-lg hover:glow transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon === 'telegram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.751-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.12.099.153.231.168.326.015.095.034.312.019.481z"/>
                    </svg>
                  )}
                  {social.icon === 'instagram' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  )}
                  {social.icon === 'youtube' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[var(--primary-color)] relative inline-block">
              Навигация
              <span className="absolute -bottom-2 left-0 w-12 h-[3px] bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {[
                { icon: HomeIcon, name: 'Главная', href: '/' },
                { icon: BuildingLibraryIcon, name: 'Университеты', href: '/universities' },
                { icon: AcademicCapIcon, name: 'Программы', href: '/programs' },
                { icon: SparklesIcon, name: 'AI-Ассистент', href: '/ai-assistant' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:translate-x-1 transition-all duration-300"
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[var(--primary-color)] relative inline-block">
              Ресурсы
              <span className="absolute -bottom-2 left-0 w-12 h-[3px] bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" />
            </h3>
            <ul className="space-y-3">
              {[
                { icon: QuestionMarkCircleIcon, name: 'Помощь', href: '#' },
                { icon: DocumentTextIcon, name: 'Условия использования', href: '#' },
                { icon: ShieldCheckIcon, name: 'Конфиденциальность', href: '#' },
                { icon: BookOpenIcon, name: 'API Документация', href: '/api/docs' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:translate-x-1 transition-all duration-300"
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[var(--primary-color)] relative inline-block">
              Контакты
              <span className="absolute -bottom-2 left-0 w-12 h-[3px] bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" />
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@eduatlassia.kz"
                  className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[rgba(212,160,74,0.1)] flex items-center justify-center">
                    <EnvelopeIcon className="w-5 h-5 text-[var(--primary-color)]" />
                  </div>
                  info@eduatlassia.kz
                </a>
              </li>
              <li>
                <a
                  href="tel:+77001234567"
                  className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[rgba(212,160,74,0.1)] flex items-center justify-center">
                    <PhoneIcon className="w-5 h-5 text-[var(--primary-color)]" />
                  </div>
                  +7 (700) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-3 text-[var(--text-secondary)]">
                <div className="w-10 h-10 rounded-lg bg-[rgba(212,160,74,0.1)] flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5 text-[var(--primary-color)]" />
                </div>
                Астана, Казахстан
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[rgba(212,160,74,0.1)] text-center">
          <p className="text-[var(--text-secondary)]">
            © {currentYear} <span className="gradient-text font-semibold">EduAtlassia</span>. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}
