'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Upload, ArrowLeft } from 'lucide-react';

export default function PublishPropertyPage() {
  const router = useRouter();
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files).map((file) => URL.createObjectURL(file));
      setImages((prev) => [...prev, ...filesArray]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No estás autenticado');

      const formData = new FormData(e.currentTarget);

      const payload = {
        title: formData.get('title'),
        transaction_type: formData.get('transaction_type')?.toString().toLowerCase(),
        type: formData.get('type')?.toString().toLowerCase(),
        price: Number(formData.get('price')),
        city: formData.get('city'),
        neighborhood: formData.get('neighborhood'),
        address: formData.get('address'),
        is_approximate_location: formData.get('approximate-location') === 'on',
        bedrooms: Number(formData.get('bedrooms')),
        bathrooms: Number(formData.get('bathrooms')),
        area_m2: Number(formData.get('area_m2')),
        description: formData.get('description'),
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/v1/properties`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error al publicar la propiedad');
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Volver al panel
        </Link>

        <h1 className="text-3xl font-bold text-slate-900 font-[family-name:var(--font-playfair)] mb-8">
          Publicar Propiedad
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-200"
        >
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-md border border-red-200 font-medium">
              {error}
            </div>
          )}

          {/* Información Básica */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
              1. Información Básica
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Título de la publicación
                </label>
                <input
                  name="title"
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                  placeholder="Ej. Hermoso apartamento en el centro"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Modalidad</label>
                <select
                  name="transaction_type"
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                >
                  <option value="venta">Venta</option>
                  <option value="arriendo">Arriendo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Tipo de inmueble</label>
                <select
                  name="type"
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                >
                  <option value="casa">Casa</option>
                  <option value="apartamento">Apartamento</option>
                  <option value="finca">Finca</option>
                  <option value="apartaestudio">Apartaestudio</option>
                  <option value="habitacion">Habitación</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Precio</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 sm:text-sm">$</span>
                  </div>
                  <input
                    name="price"
                    type="number"
                    required
                    className="pl-7 block w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Ubicación */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
              2. Ubicación
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Ciudad</label>
                <input
                  name="city"
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                  placeholder="Ej. Medellín"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Barrio o Vereda</label>
                <input
                  name="neighborhood"
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                  placeholder="Ej. El Poblado"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Dirección Exacta</label>
                <input
                  name="address"
                  type="text"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                  placeholder="Ej. Cra 43A # 1-50"
                />
              </div>
            </div>

            <div className="mt-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="approximate-location"
                    name="approximate-location"
                    type="checkbox"
                    className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-slate-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="approximate-location" className="font-medium text-slate-700">
                    Ocultar dirección exacta por privacidad
                  </label>
                  <p className="text-slate-500">
                    Si activas esta opción, en el mapa público solo se mostrará un radio aproximado
                    de la zona. Mantendremos tu dirección real oculta hasta que apruebes a un
                    comprador.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Características */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
              3. Características
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Habitaciones</label>
                <input
                  name="bedrooms"
                  type="number"
                  min="0"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Baños</label>
                <input
                  name="bathrooms"
                  type="number"
                  min="0"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Área (m²)</label>
                <input
                  name="area_m2"
                  type="number"
                  min="0"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Piso</label>
                <input
                  type="number"
                  className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Parqueadero</label>
                <select className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900">
                  <option>Sí</option>
                  <option>No</option>
                </select>
              </div>
            </div>
          </section>

          {/* Descripción */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
              4. Descripción
            </h2>
            <div>
              <textarea
                name="description"
                rows={5}
                required
                className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm text-slate-900"
                placeholder="Describe los detalles de la propiedad..."
              ></textarea>
            </div>
          </section>

          {/* Fotos */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-900 border-b border-slate-200 pb-2">
              5. Fotos
            </h2>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md bg-slate-50 hover:bg-slate-100 transition-colors relative">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <div className="flex text-sm text-slate-600 justify-center">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-transparent rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                  >
                    <span>Arrastra tus fotos aquí o haz click para seleccionar</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, GIF hasta 10MB</p>
              </div>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {images.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-md overflow-hidden border border-slate-200"
                  >
                    <img src={src} alt={`Preview ${idx}`} className="object-cover w-full h-full" />
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="pt-6">
            <button
              disabled={loading}
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors text-lg disabled:opacity-50"
            >
              {loading ? 'Publicando...' : 'Publicar Propiedad'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
