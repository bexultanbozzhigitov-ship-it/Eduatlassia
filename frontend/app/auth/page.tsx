'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  EnvelopeIcon,
  LockClosedIcon,
  UserIcon,
  EyeIcon,
  EyeSlashIcon,
  SparklesIcon,
  AcademicCapIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

export default function AuthPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password, full_name: formData.fullName }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Произошла ошибка')
      }

      // Сохраняем токен
      localStorage.setItem('auth_token', data.access_token)
      
      setSuccess(isLogin ? 'Вход выполнен успешно!' : 'Регистрация успешна!')
      
      // Перенаправляем на страницу профиля
      setTimeout(() => {
        router.push('/profile')
      }, 1000)

    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    'Персональные рекомендации университетов',
    'AI-анализ вашего профиля',
    'Подбор программ по интересам',
    'Сравнение стипендий и грантов'
  ]

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-6xl mx-auto flex gap-8 items-center">
        {/* Left side - Benefits */}
        <div className="hidden lg:flex flex-col flex-1 pr-12">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-600/20 border border-indigo-500/30 mb-6">
              <SparklesIcon className="w-5 h-5 text-indigo-400" />
              <span className="text-indigo-300 font-medium">AI-powered рекомендации</span>
            </div>
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Найди свой</span>
              <br />
              <span className="text-white">идеальный университет</span>
            </h1>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              Создай профиль, укажи свои интересы и навыки, и наш ИИ подберёт 
              лучшие университеты Казахстана специально для тебя.
            </p>
          </div>

          <div className="space-y-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-color)] border border-[rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.3)] transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-[var(--text-color)] font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* Floating decoration */}
          <div className="relative mt-8">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Right side - Auth Form */}
        <div className="w-full lg:w-[480px] flex-shrink-0">
          <div className="card-neon p-8 lg:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-float">
                <AcademicCapIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                {isLogin ? 'Добро пожаловать!' : 'Создать аккаунт'}
              </h2>
              <p className="text-[var(--text-secondary)]">
                {isLogin 
                  ? 'Войдите, чтобы продолжить' 
                  : 'Начни свой путь к образованию'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-1.5 bg-[var(--surface-light)] rounded-xl mb-8">
              <button
                onClick={() => { setIsLogin(true); setError(''); }}
                className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isLogin 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                Вход
              </button>
              <button
                onClick={() => { setIsLogin(false); setError(''); }}
                className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
                  !isLogin 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' 
                    : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                Регистрация
              </button>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/30">
                <XCircleIcon className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-300 text-sm">{error}</span>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-green-500/10 border border-green-500/30">
                <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-green-300 text-sm">{success}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Ваше имя"
                    required={!isLogin}
                    className="input-neon pl-12 w-full"
                  />
                </div>
              )}

              <div className="relative">
                <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="input-neon pl-12 w-full"
                />
              </div>

              <div className="relative">
                <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Пароль"
                  required
                  minLength={6}
                  className="input-neon pl-12 pr-12 w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>

              {isLogin && (
                <div className="text-right">
                  <button type="button" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                    Забыли пароль?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-neon w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="loader w-5 h-5 border-2" />
                    <span>Загрузка...</span>
                  </>
                ) : (
                  <>
                    <span>{isLogin ? 'Войти' : 'Создать аккаунт'}</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-[var(--border-color)]" />
              <span className="text-[var(--text-secondary)] text-sm">или</span>
              <div className="flex-1 h-px bg-[var(--border-color)]" />
            </div>

            {/* Social Login Placeholder */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--surface-light)] border border-[var(--border-color)] text-[var(--text-color)] hover:border-indigo-500/50 transition-all duration-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="font-medium">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--surface-light)] border border-[var(--border-color)] text-[var(--text-color)] hover:border-indigo-500/50 transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
                </svg>
                <span className="font-medium">Apple</span>
              </button>
            </div>

            {/* Footer */}
            <p className="text-center text-sm text-[var(--text-secondary)] mt-8">
              {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
              >
                {isLogin ? 'Зарегистрируйтесь' : 'Войдите'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

