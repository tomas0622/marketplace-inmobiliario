import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { ContactMethod } from '@marketplace-inmobiliario/shared-types';
import { Property } from '../../properties/entities/property.entity';
import { User } from '../../users/entities/user.entity';

/**
 * Lead — Registro de contacto entre comprador y vendedor.
 * Se crea cuando un comprador hace clic en "Contactar por WhatsApp".
 * buyer_id es nullable para visitantes no autenticados.
 */
@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  property_id: string;

  @ManyToOne(() => Property, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @Column({ type: 'uuid', nullable: true })
  buyer_id: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'buyer_id' })
  buyer: User | null;

  @Column({ type: 'varchar', length: 50, default: 'whatsapp' })
  contact_method: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
