import Link from 'next/link';
import { Home, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1e1b4b' }} className="pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div style={{ backgroundColor: '#4f46e5' }} className="p-2 rounded-lg">
                <Home style={{ color: '#ffffff' }} className="w-5 h-5" />
              </div>
              <span
                style={{ color: '#ffffff', fontFamily: 'var(--font-playfair)' }}
                className="text-xl font-bold"
              >
                Mercado Inmobiliario
              </span>
            </Link>
            <p style={{ color: '#c7d2fe' }} className="mb-6 leading-relaxed">
              Transformando la forma en que los colombianos encuentran su próximo hogar. Búsqueda
              inteligente, conexión directa.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                style={{ color: '#a5b4fc' }}
                className="hover:opacity-80 transition-opacity"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                style={{ color: '#a5b4fc' }}
                className="hover:opacity-80 transition-opacity"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                style={{ color: '#a5b4fc' }}
                className="hover:opacity-80 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                style={{ color: '#a5b4fc' }}
                className="hover:opacity-80 transition-opacity"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 style={{ color: '#ffffff' }} className="text-lg font-semibold mb-6">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/properties?transaction=venta"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Comprar Propiedad
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?transaction=arriendo"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Arrendar Propiedad
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Proyectos Nuevos
                </Link>
              </li>
              <li>
                <Link
                  href="/planes"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Para Inmobiliarias
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/properties/new"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Publicar Anuncio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#ffffff' }} className="text-lg font-semibold mb-6">
              Legal
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/legal/terminos"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacidad"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/cookies"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/ayuda"
                  style={{ color: '#c7d2fe' }}
                  className="hover:opacity-80 transition-opacity"
                >
                  Centro de Ayuda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#ffffff' }} className="text-lg font-semibold mb-6">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin style={{ color: '#a5b4fc' }} className="w-5 h-5 mt-0.5 shrink-0" />
                <span style={{ color: '#c7d2fe' }}>Edificio Empresarial, Medellín, Colombia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone style={{ color: '#a5b4fc' }} className="w-5 h-5 shrink-0" />
                <span style={{ color: '#c7d2fe' }}>+57 300 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail style={{ color: '#a5b4fc' }} className="w-5 h-5 shrink-0" />
                <span style={{ color: '#c7d2fe' }}>hola@mercadoinmobiliario.co</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{ borderColor: '#312e81' }}
          className="border-t pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p style={{ color: '#818cf8' }} className="text-sm">
            &copy; {new Date().getFullYear()} Mercado Inmobiliario. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2">
            <span style={{ color: '#818cf8' }} className="text-sm">
              Hecho con
            </span>
            <span style={{ color: '#f43f5e' }}>♥</span>
            <span style={{ color: '#818cf8' }} className="text-sm">
              en Colombia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
