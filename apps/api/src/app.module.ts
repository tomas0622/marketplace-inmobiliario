import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import * as path from 'path';

// Feature modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { KycModule } from './modules/kyc/kyc.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { LeadsModule } from './modules/leads/leads.module';
import { ChatModule } from './modules/chat/chat.module';
import { SearchModule } from './modules/search/search.module';
/**
 * AppModule — Módulo raíz de la aplicación.
 *
 * En NestJS, la aplicación se organiza en "módulos". Cada módulo
 * agrupa una funcionalidad (auth, users, properties, etc.).
 * Este módulo raíz los importa todos y configura los servicios
 * globales (base de datos, rate limiting, etc.).
 */
@Module({
  imports: [
    // --- Configuración global ---
    // Carga las variables de entorno desde .env
    // isGlobal: true → disponible en todos los módulos sin re-importar
    ConfigModule.forRoot({
      isGlobal: true,
      // El .env está en la raíz del monorepo (2 niveles arriba de apps/api/)
      envFilePath: path.resolve(
        __dirname,
        '..',
        '..',
        '..',
        process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
      ),
    }),

    // --- Base de datos (TypeORM + PostgreSQL) ---
    // forRootAsync permite inyectar ConfigService para leer las variables
    // de entorno de forma segura (no hardcodear credenciales)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DATABASE_HOST', 'localhost'),
        port: config.get<number>('DATABASE_PORT', 5432),
        username: config.get<string>('DATABASE_USERNAME', 'marketplace'),
        password: config.get<string>('DATABASE_PASSWORD', 'marketplace_dev_password'),
        database: config.get<string>('DATABASE_NAME', 'marketplace_inmobiliario'),
        // Carga automática de todas las entidades registradas
        autoLoadEntities: true,
        // synchronize: true crea las tablas automáticamente en desarrollo
        // NUNCA usar en producción — usar migraciones
        synchronize: config.get<string>('NODE_ENV') === 'development',
        logging: config.get<string>('NODE_ENV') === 'development',
      }),
    }),

    // --- Rate Limiting global ---
    // Protege contra ataques de fuerza bruta y abuso.
    // ttl: ventana de tiempo en milisegundos
    // limit: máximo de requests por ventana
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minuto
        limit: 100, // máx 100 requests por minuto por IP
      },
    ]),

    // --- Feature Modules (Fase 1) ---
    AuthModule,
    UsersModule,
    KycModule,
    CompaniesModule,
    PropertiesModule,
    PaymentsModule,
    SubscriptionsModule,
    ReviewsModule,
    LeadsModule,
    ChatModule,
    SearchModule,
  ],
  providers: [
    // Aplica el rate limiting a TODOS los endpoints globalmente
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
