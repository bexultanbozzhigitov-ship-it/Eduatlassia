import Link from 'next/link'
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon 
} from '@heroicons/react/24/outline'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">DataHub ВУЗ-ов РК</h3>
            <p className="text-gray-400">
              Общий каталог университетов Республики Казахстан с AI-ассистентом для выбора идеального образования.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Быстрые ссылки</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/universities" className="text-gray-400 hover:text-white transition-colors">
                  Университеты
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-gray-400 hover:text-white transition-colors">
                  Программы
                </Link>
              </li>
              <li>
                <Link href="/comparison" className="text-gray-400 hover:text-white transition-colors">
                  Сравнение
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="text-gray-400 hover:text-white transition-colors">
                  AI-Ассистент
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-bold mb-4">Ресурсы</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  О проекте
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Контакты
                </Link>
              </li>
              <li>
                <Link href="/api/docs" className="text-gray-400 hover:text-white transition-colors">
                  API Документация
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Контакты</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <EnvelopeIcon className="w-5 h-5" />
                info@datahub.kz
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-5 h-5" />
                +7 (700) 123-45-67
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="w-5 h-5" />
                Астана, Казахстан
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 DataHub ВУЗ-ов РК. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}


