import Link from 'next/link';

export default function TerminosPage() {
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
          Términos y Condiciones
        </h1>
        <p className="text-slate-500 mb-8">
          Última actualización: {new Date().toLocaleDateString('es-CO')}
        </p>

        <div className="space-y-6 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">
              1. Aceptación de los términos
            </h2>
            <p>
              Al acceder y utilizar Mercado Inmobiliario, aceptas estar sujeto a estos términos y
              condiciones de uso. Si no estás de acuerdo con alguno de los términos, te pedimos que
              no utilices nuestro servicio.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">2. Uso de la plataforma</h2>
            <p>
              El servicio está destinado a conectar usuarios interesados en comprar, vender o
              arrendar propiedades inmobiliarias en Colombia. Los usuarios se comprometen a
              proporcionar información veraz en las publicaciones.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">3. Responsabilidad</h2>
            <p>
              Mercado Inmobiliario actúa como intermediario tecnológico. No nos hacemos responsables
              de las transacciones, acuerdos o contratos que se celebren entre los usuarios, ni de
              la veracidad de la información publicada por terceros.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
