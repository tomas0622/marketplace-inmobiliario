'use client';

import { useState } from 'react';
import { Check, CreditCard, Loader2 } from 'lucide-react';

export default function PaymentsPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/v1/payments/create-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 25000,
          description: 'Publicación de propiedad - 30 días',
          userId: 'demo-user',
          type: 'publicacion',
        }),
      });

      if (!response.ok) {
        throw new Error('Error al generar el link de pago');
      }

      const data = await response.json();
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      }
    } catch (error) {
      console.error(error);
      alert('Hubo un error al iniciar el pago.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Elige tu plan</h1>
        <p className="mt-4 text-xl text-slate-600">
          Publica tu propiedad y llega a miles de compradores potenciales.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
        {/* Publicación Individual */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 flex flex-col w-full md:w-96">
          <h2 className="text-2xl font-bold text-slate-900">Publicar Propiedad</h2>
          <p className="mt-4 text-slate-500">Ideal para propietarios independientes.</p>
          <div className="mt-6">
            <span className="text-4xl font-extrabold text-slate-900">$25.000</span>
            <span className="text-slate-500"> COP</span>
          </div>

          <ul className="mt-8 space-y-4 flex-1">
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Publicación por 30 días</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Contacto directo por WhatsApp y chat</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Aparece en el mapa interactivo</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Verificación de identidad incluida</span>
            </li>
          </ul>

          <button
            onClick={handlePayment}
            disabled={isLoading}
            className="mt-8 w-full flex items-center justify-center bg-indigo-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <CreditCard className="h-5 w-5 mr-2" />
            )}
            Pagar con Wompi
          </button>
        </div>

        {/* Plan Inmobiliaria */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 flex flex-col w-full md:w-96 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            PRO
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Plan Inmobiliaria Profesional</h2>
          <p className="mt-4 text-slate-500">Para agentes e inmobiliarias.</p>
          <div className="mt-6">
            <span className="text-4xl font-extrabold text-slate-900">$150.000</span>
            <span className="text-slate-500"> COP/mes</span>
          </div>

          <ul className="mt-8 space-y-4 flex-1">
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Hasta 50 publicaciones activas</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Posicionamiento destacado</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Dashboard con estadísticas</span>
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0" />
              <span className="text-slate-700">Soporte prioritario</span>
            </li>
          </ul>

          <button
            disabled
            className="mt-8 w-full flex items-center justify-center bg-slate-100 text-slate-500 py-3 px-4 rounded-xl font-medium cursor-not-allowed"
          >
            Próximamente
          </button>
        </div>
      </div>
    </div>
  );
}
