import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Cargar variables de entorno para el CLI de TypeORM
dotenv.config({
  path: path.resolve(
    __dirname,
    '..',
    '..',
    '..',
    '..',
    process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
  ),
});

/**
 * DataSource — Conexión a la base de datos para el CLI de TypeORM.
 *
 * Este archivo lo usa el CLI de TypeORM (no NestJS) para ejecutar
 * migraciones desde la terminal:
 *   pnpm migration:run    → ejecuta migraciones pendientes
 *   pnpm migration:revert → revierte la última migración
 *   pnpm migration:generate → genera una migración a partir de cambios en las entidades
 */
export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  username: process.env.DATABASE_USERNAME || 'marketplace',
  password: process.env.DATABASE_PASSWORD || 'marketplace_dev_password',
  database: process.env.DATABASE_NAME || 'marketplace_inmobiliario',
  entities: ['src/modules/**/entities/*.entity.ts', 'src/common/entities/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false, // NUNCA true aquí — este DataSource es para migraciones
});
