import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';

/**
 * AuditLog — Registro de acciones sensibles para auditoría.
 *
 * Registra: quién hizo qué, cuándo, y sobre qué entidad.
 * NUNCA se registran datos sensibles (cédula, contraseña) en metadata.
 * Solo se registra el ID de la entidad afectada.
 */
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  /** Acción realizada (ej: 'kyc.approved', 'property.deleted', 'payment.created') */
  @Column({ type: 'varchar', length: 100 })
  @Index()
  action: string;

  /** Tipo de entidad afectada (ej: 'property', 'user', 'payment') */
  @Column({ type: 'varchar', length: 50 })
  entity_type: string;

  /** Datos adicionales (ID de la entidad, cambios, etc.) — NUNCA datos sensibles */
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, unknown> | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
