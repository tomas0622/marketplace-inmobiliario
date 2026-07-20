'use client';

import Link from 'next/link';
import { Home, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-primary-100/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary-600 p-2 rounded-lg group-hover:bg-primary-700 transition-colors">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-900 to-primary-600 font-[family-name:var(--font-playfair)]">
                Mercado Inmobiliario
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/properties?transaction=venta"
              className="text-slate-600 hover:text-primary-600 transition-colors font-medium"
            >
              Comprar
            </Link>
            <Link
              href="/properties?transaction=arriendo"
              className="text-slate-600 hover:text-primary-600 transition-colors font-medium"
            >
              Arrendar
            </Link>
            <Link
              href="/properties"
              className="text-slate-600 hover:text-primary-600 transition-colors font-medium"
            >
              Proyectos Nuevos
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-slate-600 hover:text-primary-600 font-medium transition-colors"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/dashboard/properties/new"
              className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg shadow-primary-500/30"
            >
              Publicar Propiedad
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-primary-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden glass border-t border-primary-100/20 px-4 pt-2 pb-4 space-y-1">
          <Link
            href="/properties?transaction=venta"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-md"
          >
            Comprar
          </Link>
          <Link
            href="/properties?transaction=arriendo"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-md"
          >
            Arrendar
          </Link>
          <Link
            href="/properties"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-md"
          >
            Proyectos Nuevos
          </Link>
          <Link
            href="/login"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-md"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/dashboard/properties/new"
            className="block px-3 py-2 text-base font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md"
          >
            Publicar Propiedad
          </Link>
        </div>
      )}
    </nav>
  );
}
