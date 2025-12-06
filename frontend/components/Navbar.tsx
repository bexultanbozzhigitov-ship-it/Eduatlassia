'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { 
  Bars3Icon, 
  XMarkIcon, 
  SparklesIcon,
  SunIcon,
  MoonIcon,
  SwatchIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline'

type Theme = 'dark' | 'light' | 'colorful'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [theme, setTheme] = useState<Theme>('dark')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const pathname = usePathname()
  
  // Check auth status
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    setIsLoggedIn(!!token)
  }, [pathname])

  const navItems = [
    { name: 'Главная', href: '/' },
    { name: 'Университеты', href: '/universities' },
    { name: 'Программы', href: '/programs' },
    { name: 'Поступление', href: '/admissions' },
    { name: '3D-Туры', href: '/tours' },
    { name: 'Сравнение', href: '/comparison' },
  ]

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY > 100) {
        setScrolled(true)
        if (currentScrollY > lastScrollY) {
          setHidden(true)
        } else {
          setHidden(false)
        }
      } else {
        setScrolled(false)
        setHidden(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Theme management
  useEffect(() => {
    const savedTheme = localStorage.getItem('eduatlassia-theme') as Theme
    if (savedTheme) {
      setTheme(savedTheme)
      applyTheme(savedTheme)
    }
  }, [])

  const applyTheme = (newTheme: Theme) => {
    document.body.classList.remove('light-theme', 'colorful-theme')
    if (newTheme !== 'dark') {
      document.body.classList.add(`${newTheme}-theme`)
    }
  }

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem('eduatlassia-theme', newTheme)
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-neon' : 'bg-transparent'
      } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img 
              src="/logo.png" 
              alt="EduAtlassia" 
              className="h-14 w-auto group-hover:scale-105 transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 text-base font-medium transition-all duration-300 ${
                  isActive(item.href) 
                    ? 'text-white' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {item.name}
                <span 
                  className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full transition-all duration-400 ${
                    isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Theme Switcher */}
            <div className="hidden md:flex items-center gap-2 p-2 rounded-full bg-[var(--surface-color)] border border-[rgba(212,160,74,0.2)] shadow-lg">
              <button
                onClick={() => changeTheme('dark')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow-lg glow' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
                title="Тёмная тема"
              >
                <MoonIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => changeTheme('light')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  theme === 'light' 
                    ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow-lg glow' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
                title="Светлая тема"
              >
                <SunIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => changeTheme('colorful')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  theme === 'colorful' 
                    ? 'bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
                title="Цветная тема"
              >
                <SwatchIcon className="w-5 h-5" />
              </button>
            </div>

            {/* AI Assistant Button */}
            <Link
              href="/ai-assistant"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 glow"
            >
              <SparklesIcon className="w-5 h-5" />
              <span>AI-Ассистент</span>
            </Link>

            {/* Auth/Profile Button */}
            {isLoggedIn ? (
              <Link
                href="/profile"
                className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface-color)] border border-[rgba(212,160,74,0.3)] text-white hover:border-[rgba(212,160,74,0.5)] hover:bg-[var(--surface-light)] transition-all duration-300"
              >
                <UserCircleIcon className="w-5 h-5 text-amber-400" />
                <span>Профиль</span>
              </Link>
            ) : (
              <Link
                href="/auth"
                className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface-color)] border border-[rgba(212,160,74,0.3)] text-white hover:border-[rgba(212,160,74,0.5)] hover:bg-[var(--surface-light)] transition-all duration-300"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5 text-amber-400" />
                <span>Войти</span>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--surface-color)] border border-[rgba(212,160,74,0.2)] text-[var(--text-color)]"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            mobileMenuOpen ? 'max-h-[600px] pb-6' : 'max-h-0'
          }`}
        >
          <div className="pt-4 border-t border-[rgba(212,160,74,0.2)]">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 rounded-xl mb-1 font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-light)] hover:text-white'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Theme Switcher */}
            <div className="flex items-center gap-2 p-2 mt-4 rounded-xl bg-[var(--surface-light)]">
              <button
                onClick={() => changeTheme('dark')}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                  theme === 'dark' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900' : 'text-[var(--text-secondary)]'
                }`}
              >
                <MoonIcon className="w-5 h-5" />
                <span className="text-sm">Тёмная</span>
              </button>
              <button
                onClick={() => changeTheme('light')}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                  theme === 'light' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900' : 'text-[var(--text-secondary)]'
                }`}
              >
                <SunIcon className="w-5 h-5" />
                <span className="text-sm">Светлая</span>
              </button>
              <button
                onClick={() => changeTheme('colorful')}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                  theme === 'colorful' ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900' : 'text-[var(--text-secondary)]'
                }`}
              >
                <SwatchIcon className="w-5 h-5" />
                <span className="text-sm">Яркая</span>
              </button>
            </div>

            <Link
              href="/ai-assistant"
              className="flex items-center justify-center gap-2 mt-4 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 rounded-xl font-semibold shadow-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              <SparklesIcon className="w-5 h-5" />
              AI-Ассистент
            </Link>

            {/* Mobile Auth/Profile */}
            {isLoggedIn ? (
              <Link
                href="/profile"
                className="flex items-center justify-center gap-2 mt-2 px-6 py-3 bg-[var(--surface-light)] text-white rounded-xl font-semibold border border-[rgba(212,160,74,0.3)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <UserCircleIcon className="w-5 h-5 text-amber-400" />
                Мой профиль
              </Link>
            ) : (
              <Link
                href="/auth"
                className="flex items-center justify-center gap-2 mt-2 px-6 py-3 bg-[var(--surface-light)] text-white rounded-xl font-semibold border border-[rgba(212,160,74,0.3)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5 text-amber-400" />
                Войти / Регистрация
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
