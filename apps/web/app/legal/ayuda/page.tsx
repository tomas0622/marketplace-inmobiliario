import Link from 'next/link';

export default function AyudaPage() {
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
          Centro de Ayuda
        </h1>
        <p className="text-slate-500 mb-8">
          Última actualización: {new Date().toLocaleDateString('es-CO')}
        </p>

        <div className="space-y-6 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">Preguntas Frecuentes</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-800 text-lg">
                  ¿Cómo publico mi propiedad?
                </h3>
                <p>
                  Para publicar una propiedad, debes crear una cuenta gratuita, ir a tu panel de
                  control (Dashboard) y hacer clic en el botón "Publicar Propiedad". Sigue los pasos
                  para agregar fotos, detalles y precio.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 text-lg">
                  ¿Tiene algún costo publicar?
                </h3>
                <p>
                  Ofrecemos un plan Básico gratuito que te permite publicar 1 propiedad. Si eres
                  agente inmobiliario o necesitas publicar más propiedades, puedes revisar nuestros
                  planes profesionales en la sección de Planes.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 text-lg">
                  ¿Cómo me contacto con el soporte?
                </h3>
                <p>
                  Si tienes problemas con tu cuenta o necesitas ayuda adicional, puedes escribirnos
                  a hola@mercadoinmobiliario.co o llamarnos al +57 300 123 4567.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
