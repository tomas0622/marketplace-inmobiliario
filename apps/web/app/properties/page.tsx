'use client';

import Link from 'next/link';
import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';

const PropertyMap = dynamic(() => import('../../components/PropertyMap'), { ssr: false });

function CatalogContent() {
  const searchParams = useSearchParams();

  const initialTransaction = searchParams.get('transaction') || 'todos';
  const initialType = searchParams.get('type') || 'todos';
  const minPrice = searchParams.get('min_price') ? Number(searchParams.get('min_price')) : null;
  const maxPrice = searchParams.get('max_price') ? Number(searchParams.get('max_price')) : null;
  const initialCity = searchParams.get('city') || 'todas';
  const bedrooms = searchParams.get('bedrooms') ? Number(searchParams.get('bedrooms')) : null;

  const [transactionFilter, setTransactionFilter] = useState(initialTransaction);
  const [typeFilter, setTypeFilter] = useState(initialType);
  const [cityFilter, setCityFilter] = useState(initialCity);

  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Obtener ciudades estáticas o podríamos sacarlas de la API también
  const availableCities = [
    'Medellín',
    'Bogotá',
    'Cali',
    'Rionegro',
    'Envigado',
    'Santa Fe de Antioquia',
  ];

  // Sincronizar estado si la URL cambia (ej. navegando hacia atrás)
  useEffect(() => {
    if (searchParams.get('transaction')) setTransactionFilter(searchParams.get('transaction')!);
    if (searchParams.get('type')) setTypeFilter(searchParams.get('type')!);
    if (searchParams.get('city')) setCityFilter(searchParams.get('city')!);
  }, [searchParams]);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (transactionFilter !== 'todos') query.append('transaction_type', transactionFilter);
        if (typeFilter !== 'todos') query.append('type', typeFilter);
        if (cityFilter !== 'todas') query.append('city', cityFilter);
        if (minPrice) query.append('min_price', minPrice.toString());
        if (maxPrice) query.append('max_price', maxPrice.toString());
        if (bedrooms) query.append('bedrooms', bedrooms.toString());

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/v1/properties?${query.toString()}`,
        );
        if (!res.ok) throw new Error('Error fetching properties');

        const data = await res.json();

        // Mapear los datos del backend al formato esperado por el frontend
        const mappedProperties = data.map((p: any) => ({
          id: p.id,
          title: p.title,
          price: Number(p.price),
          beds: p.bedrooms,
          baths: p.bathrooms,
          area: p.area_m2,
          transaction: p.transaction_type,
          type: p.type,
          city: p.city || 'Ubicación desconocida',
          lat: p.location?.coordinates ? p.location.coordinates[1] : null,
          lng: p.location?.coordinates ? p.location.coordinates[0] : null,
          isApproximateLocation: p.is_approximate_location,
          image: p.images && p.images.length > 0 ? p.images[0] : null,
        }));

        setProperties(mappedProperties);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [transactionFilter, typeFilter, cityFilter, minPrice, maxPrice, bedrooms]);

  const filteredProperties = properties;

  const formatPrice = (price: number, transaction: string) => {
    const formatted = new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
    return transaction === 'arriendo' ? `${formatted}/mes` : formatted;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Propiedades</h1>

        {/* Chips de filtros activos de la IA (solo visual para el usuario) */}
        {(minPrice || maxPrice || bedrooms) && (
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-sm text-slate-500 font-medium my-auto mr-2">Filtros IA:</span>
            {maxPrice && (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                💰 Hasta {formatPrice(maxPrice, 'venta')}
              </span>
            )}
            {bedrooms && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                🛏️ {bedrooms}+ habs
              </span>
            )}
          </div>
        )}

        <div className="flex flex-col space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Filtros de botones */}
            <div className="flex flex-wrap gap-2">
              {['todos', 'venta', 'arriendo'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTransactionFilter(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${transactionFilter.toLowerCase() === t.toLowerCase() ? 'bg-primary-600 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['todos', 'apartamento', 'casa', 'apartaestudio', 'habitacion', 'finca'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${typeFilter.toLowerCase() === t.toLowerCase() ? 'bg-primary-600 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {/* Filtro de ubicación */}
            <div className="relative">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 rounded-full text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors shadow-sm cursor-pointer"
              >
                <option value="todas">Todas las ciudades</option>
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Explora en el mapa</h2>
        <PropertyMap properties={filteredProperties} />
      </section>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <Link
              href={`/properties/${property.id}`}
              key={property.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-indigo-100 to-purple-100 relative overflow-hidden">
                {property.image && (
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-700 shadow-sm capitalize">
                    {property.type}
                  </span>
                  <span
                    className={`px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold shadow-sm capitalize ${property.transaction === 'venta' ? 'text-blue-600' : 'text-green-600'}`}
                  >
                    {property.transaction}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {property.title}
                </h3>
                <p className="text-2xl font-bold text-slate-900 mb-4 mt-auto">
                  {formatPrice(property.price, property.transaction)}
                </p>
                <div className="flex items-center gap-4 text-sm text-slate-500 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    <span>{property.beds} habs</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <span>{property.baths} baños</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                      />
                    </svg>
                    <span>{property.area} m²</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {filteredProperties.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500">
              No se encontraron propiedades con los filtros seleccionados.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PropertiesCatalog() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          }
        >
          <CatalogContent />
        </Suspense>
      </div>
    </main>
  );
}
