import Link from 'next/link';

export default function KycPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="text-primary-600 hover:text-primary-700 font-medium mb-4 inline-block"
        >
          ← Volver al Panel
        </Link>
        <h1 className="text-3xl font-bold text-surface-900">Verificación de Identidad (KYC)</h1>
        <p className="text-surface-500 mt-2">
          Para mantener la seguridad de nuestra plataforma, necesitamos verificar tu identidad antes
          de que puedas publicar.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-surface-200 shadow-sm mb-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
            1
          </div>
          <div>
            <h3 className="text-lg font-bold text-surface-900">Documento de Identidad</h3>
            <p className="text-surface-600 mb-4">
              Sube una foto clara del frente y reverso de tu Cédula de Ciudadanía.
            </p>
            <div className="flex gap-4">
              <button className="bg-surface-100 hover:bg-surface-200 text-surface-700 font-medium py-2 px-4 rounded-lg transition-colors border border-surface-300">
                Seleccionar Archivo...
              </button>
              <button className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm">
                Subir y Verificar
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-100 pt-6 flex items-start gap-4 mb-6">
          <div className="w-10 h-10 bg-surface-100 text-surface-400 rounded-full flex items-center justify-center font-bold">
            2
          </div>
          <div className="opacity-50">
            <h3 className="text-lg font-bold text-surface-900">Biometría Facial</h3>
            <p className="text-surface-600">
              Completa el paso 1 para habilitar la prueba de vida y reconocimiento facial.
            </p>
          </div>
        </div>

        <div className="border-t border-surface-100 pt-6 flex items-start gap-4">
          <div className="w-10 h-10 bg-surface-100 text-surface-400 rounded-full flex items-center justify-center font-bold">
            3
          </div>
          <div className="opacity-50">
            <h3 className="text-lg font-bold text-surface-900">Cruce contra Base Oficial</h3>
            <p className="text-surface-600">Verificación automática de antecedentes e identidad.</p>
          </div>
        </div>
      </div>

      <div className="bg-surface-50 p-4 rounded-xl border border-surface-200 text-sm text-surface-600 flex gap-3">
        <span className="text-lg">🔒</span>
        <p>
          Tus datos son procesados de forma encriptada bajo la Ley 1581 de Protección de Datos
          Personales. No almacenamos copias de tu documento.
        </p>
      </div>
    </div>
  );
}
