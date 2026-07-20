import Link from 'next/link';

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-100">
        <Link
          href="/"
          className="text-indigo-600 hover:text-indigo-700 mb-8 inline-block font-medium"
        >
          &larr; Volver al inicio
        </Link>
        <h1 className="text-4xl font-bold text-slate-900 font-[family-name:var(--font-playfair)] mb-4">
          Política de Privacidad
        </h1>
        <p className="text-slate-500 mb-8">
          Última actualización: {new Date().toLocaleDateString('es-CO')}
        </p>

        <div className="space-y-6 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">
              1. Información que recopilamos
            </h2>
            <p>
              Recopilamos información personal que nos proporcionas directamente al crear una
              cuenta, publicar propiedades o contactar a otros usuarios. Esto incluye nombre, correo
              electrónico, número de teléfono e información de las propiedades.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">2. Uso de la información</h2>
            <p>
              Utilizamos tu información para proveer, mantener y mejorar nuestros servicios,
              procesar transacciones, enviarte notificaciones relacionadas con el servicio y
              personalizar tu experiencia en la plataforma.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">3. Compartir información</h2>
            <p>
              No vendemos tu información personal a terceros. Solo compartimos tu información con
              otros usuarios cuando interactúas con ellos en la plataforma (por ejemplo, al enviar
              un mensaje sobre una propiedad).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
