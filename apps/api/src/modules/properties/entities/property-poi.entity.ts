import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { PoiType } from '@marketplace-inmobiliario/shared-types';
import { Property } from './property.entity';

/**
 * PropertyPoi — Punto de interés cercano a una propiedad.
 * Se obtiene de Google Places API UNA VEZ al publicar/actualizar
 * la propiedad, y se cachea aquí. No se consulta en cada visita.
 */
@Entity('property_pois')
export class PropertyPoi {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  property_id: string;

  @ManyToOne(() => Property, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @Column({ type: 'enum', enum: PoiType })
  poi_type: PoiType;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'int' })
  distance_meters: number;

  @Column({ type: 'varchar', length: 50, default: 'google_places' })
  source: string;

  @Column({ type: 'timestamp' })
  fetched_at: Date;
}
