/**
 * Página principal (landing page) — Placeholder.
 *
 * Se implementará completamente en el Paso 4 (Frontend Fase 1)
 * con hero section, buscador de propiedades, tarjetas de ejemplo, etc.
 *
 * Por ahora muestra un mensaje de confirmación de que el proyecto
 * está configurado correctamente.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      {/* Hero section placeholder */}
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-surface-900 sm:text-6xl">
          Marketplace
          <span className="text-primary-600"> Inmobiliario</span>
        </h1>

        <p className="mt-6 text-lg leading-8 text-surface-600">
          Plataforma líder en Colombia para comprar, vender y arrendar inmuebles. Encuentra casas,
          apartamentos, fincas y apartaestudios con vendedores verificados.
        </p>

        {/* Badges de estado del proyecto */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <span className="inline-flex items-center rounded-full bg-success/10 px-4 py-2 text-sm font-medium text-success">
            ✅ Proyecto configurado
          </span>
          <span className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700">
            🔧 Fase 1 — MVP en desarrollo
          </span>
        </div>

        {/* Stack tecnológico */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { name: 'Next.js', version: '15' },
            { name: 'React', version: '19' },
            { name: 'TypeScript', version: '5' },
            { name: 'TailwindCSS', version: '4' },
          ].map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-surface-200 bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-semibold text-surface-900">{tech.name}</p>
              <p className="text-xs text-surface-500">v{tech.version}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
