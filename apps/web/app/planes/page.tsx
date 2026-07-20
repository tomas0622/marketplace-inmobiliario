import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PlanesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 font-[family-name:var(--font-playfair)] mb-4">
            Planes pensados para tus necesidades
          </h1>
          <p className="text-lg text-slate-600">
            Ya sea que estés buscando tu nuevo hogar o quieras publicar tu inventario, tenemos el
            plan ideal para ti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Básico */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Básico</h3>
            <p className="text-slate-500 mb-6">Para empezar gratis</p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-slate-900">Gratis</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">1 publicación gratis por cédula verificada</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">Contacto por chat</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">Duración 30 días</span>
              </li>
            </ul>
            <Link
              href="/dashboard/properties/new"
              className="w-full py-3 px-6 rounded-full border-2 border-indigo-600 text-indigo-600 font-semibold text-center hover:bg-indigo-50 transition-colors"
            >
              Comenzar Gratis
            </Link>
          </div>

          {/* Profesional */}
          <div className="bg-indigo-900 rounded-3xl p-8 shadow-xl border border-indigo-800 flex flex-col relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
                Más popular
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Profesional</h3>
            <p className="text-indigo-200 mb-6">Para agentes independientes</p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-white">$99.000</span>
              <span className="text-indigo-200">/mes</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-indigo-50">Hasta 20 publicaciones</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-indigo-50">Posicionamiento destacado</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-indigo-50">Dashboard de estadísticas</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-indigo-50">Soporte prioritario</span>
              </li>
            </ul>
            <Link
              href="/login"
              className="w-full py-3 px-6 rounded-full bg-white text-indigo-900 font-semibold text-center hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Elegir Profesional
            </Link>
          </div>

          {/* Premium */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Premium</h3>
            <p className="text-slate-500 mb-6">Para grandes inmobiliarias</p>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-slate-900">$249.000</span>
              <span className="text-slate-500">/mes</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">Publicaciones ilimitadas</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">Todo de Profesional</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">Logo de marca en propiedades</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-slate-700">API de integración</span>
              </li>
            </ul>
            <Link
              href="/login"
              className="w-full py-3 px-6 rounded-full border-2 border-indigo-600 text-indigo-600 font-semibold text-center hover:bg-indigo-50 transition-colors"
            >
              Elegir Premium
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
