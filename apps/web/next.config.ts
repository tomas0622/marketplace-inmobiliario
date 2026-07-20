import type { NextConfig } from 'next';

/**
 * next.config.ts — Configuración de Next.js
 *
 * - output: 'standalone' → solo se activa en Docker/producción.
 *   En Windows local, los symlinks requieren permisos de administrador,
 *   así que lo desactivamos para desarrollo.
 * - images: dominios permitidos para optimización automática
 */
const nextConfig: NextConfig = {
  // Dominios de imágenes que Next.js puede optimizar
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },

  // Transpile el paquete de tipos compartidos del monorepo
  transpilePackages: ['@marketplace-inmobiliario/shared-types'],
};

export default nextConfig;
