import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { KycStep, KycStatus } from '@marketplace-inmobiliario/shared-types';
import { User } from '../../users/entities/user.entity';

/**
 * KycVerification — Registro de cada paso de verificación de identidad.
 *
 * El KYC tiene 3 pasos obligatorios (en orden):
 * 1. document: validación de la foto del documento (OCR, detección de fraude)
 * 2. biometric: selfie/video comparado contra la foto del documento
 * 3. registry_check: cruce contra Registraduría (cédula) o RUES (NIT)
 *
 * Cada intento se registra por separado para auditoría (Habeas Data).
 * En el MVP estos pasos están mockeados, pero la estructura es la misma
 * que usará el proveedor real (Truora).
 */
@Entity('kyc_verifications')
@Index(['user_id', 'step'])
export class KycVerification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'enum', enum: KycStep })
  step: KycStep;

  @Column({ type: 'enum', enum: KycStatus, default: KycStatus.PENDING })
  status: KycStatus;

  /** Referencia del proveedor KYC (ID de Truora, etc.) para trazabilidad */
  @Column({ type: 'varchar', length: 255, nullable: true })
  provider_reference: string | null;

  @Column({ type: 'timestamp', nullable: true })
  verified_at: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
