import Link from 'next/link';

export default function CookiesPage() {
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
          Política de Cookies
        </h1>
        <p className="text-slate-500 mb-8">
          Última actualización: {new Date().toLocaleDateString('es-CO')}
        </p>

        <div className="space-y-6 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">1. ¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que los sitios web almacenan en tu
              dispositivo cuando los visitas. Nos ayudan a hacer que el sitio funcione
              correctamente, sea más seguro y proporcione una mejor experiencia de usuario.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">
              2. Cómo usamos las cookies
            </h2>
            <p>
              Utilizamos cookies esenciales para el funcionamiento de la plataforma, como mantener
              tu sesión activa. También usamos cookies analíticas para entender cómo los usuarios
              interactúan con nuestro sitio y mejorar nuestros servicios.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">3. Control de cookies</h2>
            <p>
              Puedes configurar tu navegador para que rechace todas o algunas de las cookies, o para
              que te avise cuando los sitios web configuren o accedan a las cookies. Ten en cuenta
              que si desactivas o rechazas las cookies, algunas partes de este sitio pueden volverse
              inaccesibles o no funcionar correctamente.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
