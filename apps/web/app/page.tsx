import Link from 'next/link';
import {
  Send,
  MapPin,
  Search,
  MessageSquare,
  CheckCircle,
  Bed,
  Bath,
  Maximize,
  ArrowRight,
} from 'lucide-react';
import SearchBar from '../components/SearchBar';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-16 overflow-hidden">
      {/* Section 1: Hero */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-16 pb-24 md:pt-28 md:pb-32 flex flex-col md:flex-row items-center gap-12 md:gap-8">
        {/* Background decorative blob */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary-200/50 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-accent-100/50 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>

        <div className="flex-1 w-full text-center md:text-left z-10 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 font-[family-name:var(--font-playfair)] leading-tight mb-6">
            Tu próximo{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500">
              hogar
            </span>
            ,<br className="hidden md:block" /> a un mensaje de distancia
          </h1>

          <SearchBar />
        </div>

        <div className="flex-1 w-full relative h-[450px] flex items-center justify-center">
          <div className="relative w-full max-w-md h-full">
            {/* Card 1 */}
            <div className="absolute top-4 right-0 w-64 h-80 bg-gradient-to-br from-indigo-500 to-primary-700 rounded-2xl shadow-2xl tilt-card p-5 text-white flex flex-col justify-end transform rotate-6 z-10 border border-white/20 glass">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30">
                <p className="font-bold text-xl mb-1">$2.500.000 /mes</p>
                <p className="text-sm text-indigo-100 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> El Poblado, Medellín
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="absolute bottom-10 left-4 w-56 h-72 bg-gradient-to-br from-accent-400 to-rose-600 rounded-2xl shadow-2xl tilt-card p-5 text-white flex flex-col justify-end transform -rotate-12 z-20 border border-white/20 animate-float">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30">
                <p className="font-bold text-lg mb-1">$450.000.000</p>
                <p className="text-sm text-rose-100 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Norte, Barranquilla
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="absolute top-1/4 left-10 w-48 h-64 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-2xl shadow-xl tilt-card p-4 text-white flex flex-col justify-end transform -rotate-3 z-0 border border-white/20 opacity-80">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/30">
                <p className="font-bold text-sm mb-1">$1.800.000 /mes</p>
                <p className="text-xs text-teal-100 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Chapinero, Bogotá
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Marquee */}
      <section className="w-full py-8 bg-gradient-to-r from-primary-950 via-primary-900 to-primary-950 text-primary-100 border-y border-primary-800 overflow-hidden flex whitespace-nowrap relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-transparent to-primary-950 z-10 w-full pointer-events-none"></div>
        <div className="flex animate-marquee min-w-max">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="flex items-center space-x-12 px-6">
                <span className="text-2xl font-medium tracking-wide">🏠 Casas</span>
                <span className="text-primary-600 text-xl">•</span>
                <span className="text-2xl font-medium tracking-wide">🏢 Apartamentos</span>
                <span className="text-primary-600 text-xl">•</span>
                <span className="text-2xl font-medium tracking-wide">🌿 Fincas</span>
                <span className="text-primary-600 text-xl">•</span>
                <span className="text-2xl font-medium tracking-wide">🛏️ Habitaciones</span>
                <span className="text-primary-600 text-xl">•</span>
                <span className="text-2xl font-medium tracking-wide">🏡 Apartaestudios</span>
                <span className="text-primary-600 text-xl">•</span>
              </div>
            ))}
        </div>
      </section>

      {/* Section 3: Explore by City */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 font-[family-name:var(--font-playfair)]">
          Explora por ciudad
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {[
            { name: 'Medellín', color: 'from-purple-500 to-indigo-600' },
            { name: 'Bogotá', color: 'from-rose-400 to-red-600' },
            { name: 'Cali', color: 'from-amber-400 to-orange-600' },
            { name: 'Cartagena', color: 'from-cyan-400 to-blue-600' },
            { name: 'Barranquilla', color: 'from-emerald-400 to-teal-600' },
          ].map((city, idx) => (
            <Link
              href={`/properties?city=${city.name}`}
              key={idx}
              className={`h-80 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden tilt-card cursor-pointer group shadow-lg block`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${city.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>
              <div className="relative z-10 text-white">
                <h3 className="text-2xl font-bold mb-1">{city.name}</h3>
                <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/30">
                  Próximamente
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: How It Works */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-20 text-center font-[family-name:var(--font-playfair)]">
            ¿Cómo funciona?
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-4 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 border-t-2 border-dashed border-primary-200 -z-0"></div>

            <div className="flex flex-col items-center text-center relative z-10 w-full max-w-xs">
              <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Busca como hablas</h3>
              <p className="text-slate-600">
                Dile a nuestra IA exactamente qué necesitas. Sin filtros complicados.
              </p>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 w-full max-w-xs">
              <div className="w-20 h-20 bg-accent-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white">
                <MessageSquare className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Contacta de forma segura</h3>
              <p className="text-slate-600">
                Comunícate directamente por chat o WhatsApp con el propietario.
              </p>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 w-full max-w-xs">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Cierra tu trato</h3>
              <p className="text-slate-600">
                Agenda visitas y asegura tu nuevo hogar con total confianza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Featured Properties */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold text-slate-900 font-[family-name:var(--font-playfair)]">
            Recién publicados
          </h2>
          <Link
            href="/properties"
            className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1 group"
          >
            Ver todos{' '}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Apartamento de lujo con vista',
              price: 3200000,
              type: 'Apartamento',
              transaction: 'Arriendo',
              beds: 3,
              baths: 2,
              sqft: 95,
              city: 'Medellín',
            },
            {
              title: 'Casa moderna en conjunto',
              price: 650000000,
              type: 'Casa',
              transaction: 'Venta',
              beds: 4,
              baths: 3,
              sqft: 180,
              city: 'Bogotá',
            },
            {
              title: 'Apartaestudio para estrenar',
              price: 1500000,
              type: 'Apartaestudio',
              transaction: 'Arriendo',
              beds: 1,
              baths: 1,
              sqft: 45,
              city: 'Cali',
            },
          ].map((prop, idx) => (
            <Link
              href={`/properties/${idx + 1}`}
              key={idx}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 tilt-card transition-all group block"
            >
              {/* Gradient placeholder instead of image */}
              <div
                className={`h-56 w-full relative bg-gradient-to-br ${idx === 0 ? 'from-slate-700 to-slate-900' : idx === 1 ? 'from-indigo-800 to-slate-900' : 'from-slate-800 to-stone-800'}`}
              >
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    {prop.type}
                  </span>
                  <span
                    className={`bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${prop.transaction === 'Venta' ? 'text-primary-600' : 'text-accent-600'}`}
                  >
                    {prop.transaction}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-2xl font-bold text-slate-900 mb-2">
                  ${prop.price.toLocaleString('es-CO')}
                  {prop.transaction === 'Arriendo' && (
                    <span className="text-sm text-slate-500 font-normal">/mes</span>
                  )}
                </p>
                <h3 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
                  {prop.title}
                </h3>
                <p className="text-slate-500 text-sm mb-5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {prop.city}
                </p>

                <div className="flex items-center gap-4 text-slate-600 text-sm border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-slate-400" /> {prop.beds}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-slate-400" /> {prop.baths}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Maximize className="w-4 h-4 text-slate-400" /> {prop.sqft} m²
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 6: Dual CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl p-10 bg-gradient-to-br from-primary-900 to-primary-700 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-playfair)] relative z-10">
              Publica tu propiedad
            </h3>
            <p className="text-primary-100 mb-8 max-w-sm relative z-10">
              Llega a miles de buscadores calificados y arrienda o vende tu propiedad más rápido que
              nunca.
            </p>
            <Link
              href="/dashboard/properties/new"
              className="inline-block bg-white text-primary-900 font-semibold px-8 py-3.5 rounded-full hover:bg-slate-50 transition-colors shadow-lg relative z-10"
            >
              Comenzar gratis
            </Link>
          </div>

          <div className="rounded-3xl p-10 bg-slate-900 text-white relative overflow-hidden shadow-xl">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-500 opacity-10 rounded-full blur-3xl translate-y-1/2 translate-x-1/4"></div>
            <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-playfair)] relative z-10">
              Planes para Inmobiliarias
            </h3>
            <p className="text-slate-300 mb-8 max-w-sm relative z-10">
              Herramientas avanzadas, integraciones CRM y posicionamiento destacado para tu
              inventario.
            </p>
            <Link
              href="/planes"
              className="inline-block bg-accent-600 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-accent-500 transition-colors shadow-lg shadow-accent-600/20 relative z-10"
            >
              Ver planes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
