import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Property } from './property.entity';

/**
 * PropertyImage — Foto de una propiedad almacenada en Cloudinary.
 * El campo `order` permite al vendedor definir el orden de las fotos.
 */
@Entity('property_images')
export class PropertyImage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  property_id: string;

  @ManyToOne(() => Property, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  /** URL de la imagen optimizada por Cloudinary */
  @Column({ type: 'varchar', length: 500 })
  cloudinary_url: string;

  @Column({ type: 'int', default: 0 })
  order: number;
}
