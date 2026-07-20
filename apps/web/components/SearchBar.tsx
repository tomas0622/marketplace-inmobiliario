'use client';

import { useState } from 'react';
import { Send, Search, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<{
    message: string;
    filters: Record<string, any>;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:3001/api/v1/search/conversational', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      setResponse(data);
    } catch {
      setError(
        'El servidor de búsqueda no está disponible. Asegúrate de que el backend esté corriendo en el puerto 3001.',
      );
      setResponse({
        message: `Entendido, buscas: "${query}". Mientras conectamos la IA, aquí tienes el catálogo completo.`,
        filters: {},
      });
    } finally {
      setIsLoading(false);
    }
  };

  const hasFilters =
    response?.filters && Object.keys(response.filters).some((k) => response.filters[k] !== null);

  return (
    <div className="w-full mt-10 max-w-2xl mx-auto md:mx-0 relative">
      <form
        onSubmit={handleSearch}
        className="shadow-xl shadow-primary-500/10 rounded-2xl bg-white border border-slate-200 p-2 pl-6 pr-2 flex items-center gap-3 hover:border-primary-300 transition-colors focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-100"
      >
        <Search className="w-6 h-6 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Busca como hablas: "Quiero un apto con balcón en Medellín por menos de 2 millones..."'
          className="w-full py-4 bg-transparent outline-none text-slate-700 placeholder-slate-400 text-sm md:text-base"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white p-4 rounded-xl transition-colors shrink-0 flex items-center justify-center"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </form>

      {response && (
        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-lg relative animate-fade-in-up">
          {/* Chat bubble tail */}
          <div className="absolute -top-3 left-8 w-6 h-6 bg-white border-t border-l border-slate-200 transform rotate-45"></div>

          <p className="text-slate-700 mb-4 relative z-10">{response.message}</p>

          {error && (
            <p className="text-sm text-amber-600 mb-4 relative z-10 bg-amber-50 p-3 rounded-lg border border-amber-200">
              ⚠️ {error}
            </p>
          )}

          {hasFilters && (
            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
              {Object.entries(response.filters).map(([key, value]) => {
                if (value === null || value === undefined) return null;

                // Formatear el valor dependiendo de su tipo
                let displayValue = String(value);
                if (typeof value === 'object' && value !== null) {
                  if ('min' in value || 'max' in value) {
                    const min = value.min ? `$${value.min.toLocaleString('es-CO')}` : '$0';
                    const max = value.max ? `$${value.max.toLocaleString('es-CO')}` : 'Sin límite';
                    displayValue = `${min} - ${max}`;
                  } else {
                    displayValue = JSON.stringify(value);
                  }
                } else if (typeof value === 'boolean') {
                  displayValue = value ? 'Sí' : 'No';
                }

                return (
                  <span
                    key={key}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700 border border-primary-200"
                  >
                    {displayValue}
                  </span>
                );
              })}
            </div>
          )}

          {response &&
            (() => {
              const params = new URLSearchParams();
              if (response.filters) {
                Object.entries(response.filters).forEach(([key, value]) => {
                  if (value !== null && value !== undefined && value !== '') {
                    // Manejar caso de min/max si vienen como objeto
                    if (typeof value === 'object' && ('min' in value || 'max' in value)) {
                      if (value.min) params.append('minPrice', String(value.min));
                      if (value.max) params.append('maxPrice', String(value.max));
                    } else {
                      // Mapear minPrice/maxPrice a los nombres que usa la url (min_price/max_price) o usarlos tal cual
                      const paramKey =
                        key === 'minPrice' ? 'min_price' : key === 'maxPrice' ? 'max_price' : key;
                      params.append(paramKey, String(value));
                    }
                  }
                });
              }
              const qs = params.toString();
              const href = `/properties${qs ? `?${qs}` : ''}`;

              return (
                <Link
                  href={href}
                  className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-xl transition-colors w-full sm:w-auto relative z-10"
                >
                  {hasFilters ? 'Ver resultados' : 'Ver catálogo completo'}
                </Link>
              );
            })()}
        </div>
      )}
    </div>
  );
}
