import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';
import {
  PropertyType,
  PropertyStatus,
  TransactionType,
} from '@marketplace-inmobiliario/shared-types';
import { User } from '../../users/entities/user.entity';
import { Company } from '../../companies/entities/company.entity';

/**
 * Property — Entidad de propiedad inmobiliaria.
 *
 * Columnas especiales:
 * - location: punto geográfico (PostGIS) para búsquedas por radio
 * - embedding: vector de 1536 dimensiones (pgvector) para búsqueda
 *   semántica con IA — existe desde la migración 1 pero se usa en Fase 2
 */
@Entity('properties')
export class Property {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  owner_id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @Column({ type: 'uuid', nullable: true })
  company_id: string | null;

  @ManyToOne(() => Company, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'company_id' })
  company: Company | null;

  @Column({ type: 'enum', enum: PropertyType })
  type: PropertyType;

  @Column({ type: 'enum', enum: TransactionType, default: TransactionType.VENTA })
  transaction_type: TransactionType;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  neighborhood: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  address: string | null;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  price: number;

  @Column({ type: 'text', array: true, default: [] })
  images: string[];

  /**
   * Ubicación geográfica como punto PostGIS.
   * Se almacena con SRID 4326 (coordenadas GPS estándar: latitud/longitud).
   * TypeORM no tiene tipo nativo para geometry, así que se maneja
   * como objeto GeoJSON { type: 'Point', coordinates: [lng, lat] }
   * y se mapea con queries raw de PostGIS cuando se necesite.
   */
  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326,
    nullable: true,
  })
  @Index({ spatial: true })
  location: object | null;

  /**
   * Si es true, la propiedad no mostrará su dirección exacta en el mapa público,
   * sino un radio/círculo aproximado por motivos de privacidad.
   */
  @Column({ type: 'boolean', default: false })
  is_approximate_location: boolean;

  @Column({ type: 'int', default: 0 })
  bedrooms: number;

  @Column({ type: 'int', default: 0 })
  bathrooms: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  area_m2: number | null;

  @Column({ type: 'enum', enum: PropertyStatus, default: PropertyStatus.DRAFT })
  status: PropertyStatus;

  /**
   * Embedding vectorial para búsqueda semántica (Fase 2).
   * La columna existe desde la migración 1 para evitar migraciones
   * disruptivas después. Tipo: vector(1536) de pgvector.
   * En la entidad se declara como string nullable porque TypeORM
   * no tiene tipo nativo para pgvector.
   */
  @Column({ type: 'varchar', nullable: true, select: false })
  embedding: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
