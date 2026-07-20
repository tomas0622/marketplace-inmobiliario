import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({
  path: path.resolve(
    __dirname,
    '..',
    '..',
    '..',
    '..',
    '..',
    process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
  ),
});

/**
 * Seed — Datos de desarrollo para pruebas locales.
 *
 * Crea usuarios, propiedades y datos de ejemplo con información
 * colombiana realista (ciudades, precios en COP, coordenadas reales).
 *
 * Ejecutar con: pnpm --filter @marketplace-inmobiliario/api seed
 */
async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT || '5432'),
    username: process.env.DATABASE_USERNAME || 'marketplace',
    password: process.env.DATABASE_PASSWORD || 'marketplace_dev_password',
    database: process.env.DATABASE_NAME || 'marketplace_inmobiliario',
    entities: ['src/modules/**/entities/*.entity.ts', 'src/common/entities/*.entity.ts'],
    synchronize: false,
  });

  await dataSource.initialize();
  console.log('📦 Conexión a BD establecida');

  const queryRunner = dataSource.createQueryRunner();

  try {
    await queryRunner.startTransaction();

    const passwordHash = await bcrypt.hash('Password123!', 12);

    // --- Usuarios ---
    console.log('👤 Creando usuarios...');

    // Admin
    await queryRunner.query(
      `
      INSERT INTO users (id, email, password_hash, role, full_name, phone, document_type, document_number, data_consent, data_consent_at)
      VALUES (
        uuid_generate_v4(), 'admin@marketplace.com', $1, 'admin',
        'Administrador Plataforma', '3001234567', 'cedula', 'ENCRYPTED_1234567890',
        true, NOW()
      )
      ON CONFLICT (email) DO NOTHING
    `,
      [passwordHash],
    );

    // Vendedor Independiente verificado
    await queryRunner.query(
      `
      INSERT INTO users (id, email, password_hash, role, full_name, phone, document_type, document_number, data_consent, data_consent_at)
      VALUES (
        uuid_generate_v4(), 'vendedor@ejemplo.com', $1, 'vendedor_independiente',
        'Carlos Martínez López', '3109876543', 'cedula', 'ENCRYPTED_9876543210',
        true, NOW()
      )
      ON CONFLICT (email) DO NOTHING
    `,
      [passwordHash],
    );

    // Vendedor sin verificar
    await queryRunner.query(
      `
      INSERT INTO users (id, email, password_hash, role, full_name, phone, document_type, document_number, data_consent, data_consent_at)
      VALUES (
        uuid_generate_v4(), 'vendedor2@ejemplo.com', $1, 'vendedor_independiente',
        'María García Rodríguez', '3201112233', 'cedula', 'ENCRYPTED_1122334455',
        true, NOW()
      )
      ON CONFLICT (email) DO NOTHING
    `,
      [passwordHash],
    );

    // Comprador
    await queryRunner.query(
      `
      INSERT INTO users (id, email, password_hash, role, full_name, phone, document_type, document_number, data_consent, data_consent_at)
      VALUES (
        uuid_generate_v4(), 'comprador@ejemplo.com', $1, 'comprador',
        'Ana Sofía Herrera', '3155556677', 'cedula', 'ENCRYPTED_5566778899',
        true, NOW()
      )
      ON CONFLICT (email) DO NOTHING
    `,
      [passwordHash],
    );

    // Representante legal inmobiliaria
    await queryRunner.query(
      `
      INSERT INTO users (id, email, password_hash, role, full_name, phone, document_type, document_number, data_consent, data_consent_at)
      VALUES (
        uuid_generate_v4(), 'inmobiliaria@ejemplo.com', $1, 'inmobiliaria',
        'Jorge Enrique Peña', '3007778899', 'nit', 'ENCRYPTED_900123456',
        true, NOW()
      )
      ON CONFLICT (email) DO NOTHING
    `,
      [passwordHash],
    );

    console.log('✅ Usuarios creados');

    // --- Propiedades (usando el vendedor verificado) ---
    console.log('🏠 Creando propiedades de ejemplo...');

    const vendedorResult = await queryRunner.query(
      `SELECT id FROM users WHERE email = 'vendedor@ejemplo.com' LIMIT 1`,
    );

    if (vendedorResult.length > 0) {
      const vendedorId = vendedorResult[0].id;

      const properties = [
        {
          type: 'apartamento',
          title: 'Apartamento moderno en El Poblado',
          description:
            'Hermoso apartamento de 85m² en el corazón de El Poblado, Medellín. Acabados de alta gama, cocina integral, balcón con vista a la ciudad. A 5 minutos del Parque Lleras.',
          price: 380000000,
          lat: 6.2086,
          lng: -75.5659,
          bedrooms: 2,
          bathrooms: 2,
          area: 85,
          status: 'published',
        },
        {
          type: 'casa',
          title: 'Casa campestre en Envigado',
          description:
            'Amplia casa campestre de 250m² con jardín, piscina privada y zona BBQ. Ubicada en zona tranquila de Envigado, ideal para familias. 3 niveles, garaje doble.',
          price: 720000000,
          lat: 6.1743,
          lng: -75.5753,
          bedrooms: 4,
          bathrooms: 3,
          area: 250,
          status: 'published',
        },
        {
          type: 'apartaestudio',
          title: 'Apartaestudio cerca a la UdeA',
          description:
            'Apartaestudio amoblado de 35m² perfecto para estudiantes. Cerca de la Universidad de Antioquia y estación del Metro Universidad.',
          price: 850000,
          lat: 6.2674,
          lng: -75.5681,
          bedrooms: 1,
          bathrooms: 1,
          area: 35,
          status: 'published',
        },
        {
          type: 'finca',
          title: 'Finca recreativa en Santa Fe de Antioquia',
          description:
            'Espectacular finca de 5.000m² con piscina, kiosco, cancha de fútbol y 8 habitaciones. Clima cálido, a 1 hora de Medellín por la vía al mar.',
          price: 1200000000,
          lat: 6.5567,
          lng: -75.8272,
          bedrooms: 8,
          bathrooms: 5,
          area: 5000,
          status: 'published',
        },
        {
          type: 'apartamento',
          title: 'Penthouse en Laureles con terraza',
          description:
            'Lujoso penthouse de 120m² en el barrio Laureles. Terraza privada de 40m², vista panorámica, 2 parqueaderos. Zona gastronómica a pie.',
          price: 550000000,
          lat: 6.2446,
          lng: -75.5916,
          bedrooms: 3,
          bathrooms: 2,
          area: 120,
          status: 'published',
        },
      ];

      for (const prop of properties) {
        await queryRunner.query(
          `
          INSERT INTO properties (id, owner_id, type, title, description, price, location, bedrooms, bathrooms, area_m2, status)
          VALUES (
            uuid_generate_v4(), $1, $2, $3, $4, $5,
            ST_SetSRID(ST_MakePoint($6, $7), 4326),
            $8, $9, $10, $11
          )
        `,
          [
            vendedorId,
            prop.type,
            prop.title,
            prop.description,
            prop.price,
            prop.lng,
            prop.lat,
            prop.bedrooms,
            prop.bathrooms,
            prop.area,
            prop.status,
          ],
        );
      }

      console.log('✅ Propiedades creadas');

      // --- KYC del vendedor verificado ---
      console.log('🔐 Creando verificaciones KYC...');
      const steps = ['document', 'biometric', 'registry_check'];
      for (const step of steps) {
        await queryRunner.query(
          `
          INSERT INTO kyc_verifications (id, user_id, step, status, provider_reference, verified_at)
          VALUES (uuid_generate_v4(), $1, $2, 'approved', 'mock_ref_' || $2, NOW())
        `,
          [vendedorId, step],
        );
      }
      console.log('✅ KYC creado');
    }

    await queryRunner.commitTransaction();
    console.log('\n🎉 Seed completado exitosamente');
  } catch (error) {
    await queryRunner.rollbackTransaction();
    console.error('❌ Error en seed:', error);
    throw error;
  } finally {
    await queryRunner.release();
    await dataSource.destroy();
  }
}

seed();
