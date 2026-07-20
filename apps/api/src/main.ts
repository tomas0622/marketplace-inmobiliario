import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import helmet from 'helmet';
import { AppModule } from './app.module';

/**
 * Bootstrap — Punto de entrada de la aplicación NestJS.
 *
 * Aquí se configuran las capas de seguridad globales que aplican
 * a TODOS los endpoints, antes de que llegue cualquier request
 * a los controladores:
 *
 * 1. Helmet: agrega headers HTTP de seguridad (HSTS, CSP, etc.)
 * 2. CORS: controla qué dominios pueden hacer requests al API
 * 3. ValidationPipe: rechaza cualquier dato que no cumpla las reglas
 *    definidas en los DTOs (previene inyección SQL, XSS, etc.)
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // --- Headers de seguridad HTTP ---
  // helmet() añade automáticamente: X-Content-Type-Options, X-Frame-Options,
  // Strict-Transport-Security (HSTS), Content-Security-Policy, etc.
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          // Permitir scripts de Mapbox y Wompi (embebidos en el frontend)
          scriptSrc: ["'self'", 'https://api.mapbox.com', 'https://checkout.wompi.co'],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://api.mapbox.com'],
          imgSrc: ["'self'", 'data:', 'https://res.cloudinary.com', 'https://*.mapbox.com'],
          connectSrc: [
            "'self'",
            'https://api.mapbox.com',
            'https://sandbox.wompi.co',
            'https://production.wompi.co',
          ],
        },
      },
    }),
  );

  // --- CORS ---
  // Solo el frontend puede hacer requests al API
  app.enableCors({
    origin:
      process.env.NODE_ENV === 'production'
        ? [process.env.FRONTEND_URL || 'https://tudominio.com']
        : ['http://localhost:3000'], // Next.js en desarrollo
    credentials: true,
  });

  // --- Prefijo global de la API ---
  app.setGlobalPrefix('api/v1');

  // --- Validación global de inputs ---
  // Esto aplica a TODOS los endpoints automáticamente.
  // whitelist: true → elimina propiedades que no están en el DTO
  // forbidNonWhitelisted: true → lanza error si envían propiedades extra
  // transform: true → convierte los datos del request al tipo del DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = process.env.API_PORT || 3001;
  await app.listen(port);
  logger.log(`🚀 API corriendo en http://localhost:${port}/api/v1`);
}

bootstrap();
