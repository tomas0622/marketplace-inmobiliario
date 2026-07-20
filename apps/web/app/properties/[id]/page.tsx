import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Maximize,
  CheckCircle,
  Shield,
  MessageSquare,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import ImageCarousel from '../../../components/ImageCarousel';

const propertiesData: Record<string, any> = {
  '1': {
    id: '1',
    title: 'Apartamento de Lujo en El Poblado',
    price: 850000000,
    transaction: 'venta',
    type: 'Apartamento',
    beds: 3,
    baths: 2,
    area: 120,
    city: 'Medellín, Antioquia',
    description:
      'Espectacular apartamento ubicado en una de las zonas más exclusivas de la ciudad. Cuenta con excelentes acabados, iluminación natural, cocina integral abierta y balcón con vista panorámica. Unidad residencial completa con piscina, gimnasio, y zonas verdes. Ideal para familias o profesionales que buscan un estilo de vida premium.',
    seller: 'Inmobiliaria Premium',
    images: [
      { url: 'gradient-1', alt: 'Vista 1' },
      { url: 'gradient-2', alt: 'Vista 2' },
      { url: 'gradient-3', alt: 'Vista 3' },
      { url: 'gradient-4', alt: 'Vista 4' },
      { url: 'gradient-5', alt: 'Vista 5' },
    ],
  },
  '2': {
    id: '2',
    title: 'Casa Campestre Llanogrande',
    price: 2500000000,
    transaction: 'venta',
    type: 'Casa',
    beds: 4,
    baths: 4,
    area: 350,
    city: 'Rionegro, Antioquia',
    description:
      'Hermosa casa campestre con amplio lote verde, acabados modernos y excelente iluminación. Perfecta para quienes buscan tranquilidad cerca a la ciudad.',
    seller: 'PropiedadesAntioquia',
    images: [
      { url: 'gradient-3', alt: 'Vista 1' },
      { url: 'gradient-1', alt: 'Vista 2' },
      { url: 'gradient-4', alt: 'Vista 3' },
      { url: 'gradient-2', alt: 'Vista 4' },
    ],
  },
  '3': {
    id: '3',
    title: 'Apartaestudio Laureles',
    price: 320000000,
    transaction: 'venta',
    type: 'Apartaestudio',
    beds: 1,
    baths: 1,
    area: 45,
    city: 'Medellín, Antioquia',
    description:
      'Acogedor apartaestudio ideal para inversión o parejas, muy central y con excelentes vías de acceso. Diseño tipo loft con acabados de primera.',
    seller: 'Juan Pérez',
    images: [
      { url: 'gradient-2', alt: 'Vista 1' },
      { url: 'gradient-5', alt: 'Vista 2' },
      { url: 'gradient-1', alt: 'Vista 3' },
    ],
  },
  '4': {
    id: '4',
    title: 'Habitación Amoblada Envigado',
    price: 850000,
    transaction: 'arriendo',
    type: 'Habitación',
    beds: 1,
    baths: 1,
    area: 15,
    city: 'Envigado, Antioquia',
    description:
      'Habitación amplia con baño privado en unidad cerrada. Incluye servicios, internet de alta velocidad y acceso a zonas comunes.',
    seller: 'María López',
    images: [
      { url: 'gradient-4', alt: 'Vista 1' },
      { url: 'gradient-3', alt: 'Vista 2' },
      { url: 'gradient-2', alt: 'Vista 3' },
    ],
  },
  '5': {
    id: '5',
    title: 'Finca en Santa Fe de Antioquia',
    price: 1800000000,
    transaction: 'venta',
    type: 'Finca',
    beds: 5,
    baths: 3,
    area: 500,
    city: 'Santa Fe, Antioquia',
    description:
      'Espectacular finca de recreo con piscina, kiosco, árboles frutales y gran extensión de tierra. Clima cálido todo el año, ideal para fines de semana.',
    seller: 'FincasDeAntioquia',
    images: [
      { url: 'gradient-5', alt: 'Vista 1' },
      { url: 'gradient-1', alt: 'Vista 2' },
      { url: 'gradient-3', alt: 'Vista 3' },
      { url: 'gradient-2', alt: 'Vista 4' },
    ],
  },
  '6': {
    id: '6',
    title: 'Habitación cerca UdeA',
    price: 650000,
    transaction: 'arriendo',
    type: 'Habitación',
    beds: 1,
    baths: 1,
    area: 12,
    city: 'Medellín, Antioquia',
    description:
      'Habitación sencilla perfecta para estudiantes, a pocas cuadras de la universidad. Muy iluminada y en zona segura.',
    seller: 'Carlos Ruiz',
    images: [
      { url: 'gradient-1', alt: 'Vista 1' },
      { url: 'gradient-4', alt: 'Vista 2' },
    ],
  },
};

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const property = propertiesData[id];

  if (!property) {
    notFound();
  }

  const formattedPrice = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(property.price);

  const priceDisplay =
    property.transaction === 'arriendo' ? `${formattedPrice}/mes` : formattedPrice;

  // Filtramos un par de propiedades similares al azar para la sección de abajo
  const similarProperties = Object.values(propertiesData)
    .filter((p) => p.id !== id && p.transaction === property.transaction)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 pt-16 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm hover:bg-slate-50 transition-colors text-slate-700 font-medium text-sm border border-slate-200 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>

        {/* Componente Carrusel */}
        <ImageCarousel images={property.images} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wide">
                  {property.type}
                </span>
                <span className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-wide">
                  {property.transaction}
                </span>
              </div>

              {/* Title & Price */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2 font-[family-name:var(--font-playfair)]">
                    {property.title}
                  </h1>
                  <p className="text-slate-500 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {property.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-extrabold text-primary-600">{priceDisplay}</p>
                  <p className="text-slate-400 text-sm">COP</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-100 mb-8">
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                    Habitaciones
                  </span>
                  <span className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Bed className="w-5 h-5 text-slate-400" /> {property.beds}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                    Baños
                  </span>
                  <span className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Bath className="w-5 h-5 text-slate-400" /> {property.baths}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs uppercase tracking-wider mb-1">Área</span>
                  <span className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Maximize className="w-5 h-5 text-slate-400" /> {property.area} m²
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                    Estado
                  </span>
                  <span className="text-2xl font-bold text-emerald-600">Disponible</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Descripción</h2>
                <p className="text-slate-600 leading-relaxed">{property.description}</p>
              </div>
            </div>

            {/* Propiedades Similares */}
            {similarProperties.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Propiedades similares</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {similarProperties.map((simProp) => (
                    <Link
                      href={`/properties/${simProp.id}`}
                      key={simProp.id}
                      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:-translate-y-1"
                    >
                      <div
                        className="aspect-[4/3] w-full relative overflow-hidden"
                        style={{
                          background: simProp.images[0]?.url.startsWith('gradient')
                            ? simProp.images[0].url === 'gradient-1'
                              ? 'linear-gradient(to bottom right, #f1f5f9, #cbd5e1)'
                              : simProp.images[0].url === 'gradient-2'
                                ? 'linear-gradient(to bottom right, #e2e8f0, #94a3b8)'
                                : simProp.images[0].url === 'gradient-3'
                                  ? 'linear-gradient(to bottom right, #f8fafc, #64748b)'
                                  : simProp.images[0].url === 'gradient-4'
                                    ? 'linear-gradient(to bottom right, #f1f5f9, #475569)'
                                    : 'linear-gradient(to bottom right, #e2e8f0, #334155)'
                            : '#f1f5f9',
                        }}
                      >
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-700 shadow-sm capitalize">
                            {simProp.type}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                          {simProp.title}
                        </h3>
                        <p className="text-xl font-bold text-slate-900 mb-4 mt-auto">
                          {new Intl.NumberFormat('es-CO', {
                            style: 'currency',
                            currency: 'COP',
                            minimumFractionDigits: 0,
                          }).format(simProp.price)}
                          {simProp.transaction === 'arriendo' && '/mes'}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-slate-500 pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-1">
                            <Bed className="w-4 h-4" /> {simProp.beds}
                          </div>
                          <div className="flex items-center gap-1">
                            <Bath className="w-4 h-4" /> {simProp.baths}
                          </div>
                          <div className="flex items-center gap-1">
                            <Maximize className="w-4 h-4" /> {simProp.area} m²
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Contact */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Contactar al Vendedor</h2>

              <div className="flex items-center gap-4 mb-6 p-4 bg-slate-50 rounded-xl">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{property.seller}</p>
                  <p className="text-sm text-emerald-600 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Vendedor Verificado
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {/* WhatsApp Button */}
                <button
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: '#25D366' }}
                >
                  📱 Contactar por WhatsApp
                </button>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink-0 mx-4 text-slate-400 text-xs">o también</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                {/* Internal Chat Button */}
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl transition-colors">
                  <MessageSquare className="w-5 h-5" />
                  Enviar Mensaje Privado
                </button>
              </div>

              <p className="text-xs text-center text-slate-400 mt-4">
                Tus datos están protegidos bajo la Ley 1581.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
