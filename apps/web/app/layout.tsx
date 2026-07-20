import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

/**
 * Inter — Tipografía principal del proyecto.
 *
 * Next.js descarga la fuente en build time y la sirve desde el
 * mismo dominio (sin llamadas a Google Fonts en cada visita).
 * Esto mejora el rendimiento (Web Vitals) y la privacidad.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

/**
 * Metadata SEO — se aplica a TODAS las páginas como base.
 * Cada página puede sobreescribirla con su propio export de metadata.
 */
export const metadata: Metadata = {
  title: {
    default: 'Marketplace Inmobiliario | Encuentra tu hogar ideal en Colombia',
    template: '%s | Marketplace Inmobiliario',
  },
  description:
    'Plataforma líder en Colombia para comprar, vender y arrendar inmuebles. Casas, apartamentos, fincas y apartaestudios con vendedores verificados.',
  keywords: [
    'inmuebles Colombia',
    'casas en venta',
    'apartamentos Medellín',
    'fincas Antioquia',
    'marketplace inmobiliario',
    'arriendo Colombia',
  ],
  authors: [{ name: 'Marketplace Inmobiliario' }],
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Marketplace Inmobiliario',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * RootLayout — Layout raíz que envuelve TODAS las páginas.
 *
 * En Next.js App Router, el layout.tsx es el equivalente al
 * _app.tsx de Pages Router. Aquí van:
 * - Fuentes globales
 * - Estilos globales (CSS)
 * - Metadata SEO base
 * - Providers (autenticación, temas, etc.) — se añaden en Paso 4
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-surface-50 text-surface-900 min-h-screen">{children}</body>
    </html>
  );
}
