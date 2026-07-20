import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SubscriptionPlan, SubscriptionStatus } from '@marketplace-inmobiliario/shared-types';
import { Company } from '../../companies/entities/company.entity';

/**
 * Subscription — Suscripción mensual de una inmobiliaria.
 * Incluye trial de 30 días (requiere tarjeta tokenizada desde el registro).
 */
@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  company_id: string;

  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ type: 'enum', enum: SubscriptionPlan })
  plan: SubscriptionPlan;

  @Column({ type: 'enum', enum: SubscriptionStatus, default: SubscriptionStatus.TRIAL })
  status: SubscriptionStatus;

  @Column({ type: 'timestamp', nullable: true })
  trial_ends_at: Date | null;

  /** Token de la tarjeta tokenizada vía Wompi (para cobro automático) */
  @Column({ type: 'varchar', length: 255, nullable: true })
  wompi_payment_source_token: string | null;

  /** Límite de publicaciones activas según el plan */
  @Column({ type: 'int', default: 10 })
  listings_limit: number;
}
