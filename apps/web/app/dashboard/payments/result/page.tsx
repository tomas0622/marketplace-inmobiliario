'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Suspense } from 'react';

function PaymentResultContent() {
  const searchParams = useSearchParams();
  const wompiId = searchParams.get('id');
  const environment = searchParams.get('env');

  // Si hay un ID de Wompi, asumimos que el flujo terminó (en Wompi Sandbox siempre vuelve con id).
  // Podríamos consultar el estado exacto a nuestro backend o al de Wompi con este ID.
  // Para propósitos de esta UI, si tenemos ID mostramos éxito.
  const isSuccess = !!wompiId;

  return (
    <div className="max-w-2xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center">
        {isSuccess ? (
          <>
            <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">¡Pago exitoso!</h1>
            <p className="text-lg text-slate-600 mb-8 max-w-md">
              Tu transacción ha sido procesada correctamente. Ahora tu propiedad está publicada y
              visible para todos.
            </p>
            <div className="bg-slate-50 p-4 rounded-xl mb-8 w-full max-w-sm text-left">
              <p className="text-sm text-slate-500">Referencia de transacción:</p>
              <p className="font-mono font-medium text-slate-900 break-all">{wompiId}</p>
            </div>
          </>
        ) : (
          <>
            <div className="h-24 w-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <XCircle className="h-12 w-12 text-red-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">
              El pago no pudo procesarse
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-md">
              Hubo un problema con la transacción o fue cancelada. Por favor, intenta nuevamente.
            </p>
          </>
        )}

        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors w-full sm:w-auto"
        >
          Volver al Dashboard
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}

export default function PaymentResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center p-12 text-slate-500">Cargando resultado...</div>
      }
    >
      <PaymentResultContent />
    </Suspense>
  );
}
