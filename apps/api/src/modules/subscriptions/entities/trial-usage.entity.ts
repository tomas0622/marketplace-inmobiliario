import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { TrialType } from '@marketplace-inmobiliario/shared-types';

/**
 * TrialUsage — Control de uso de beneficios de primera vez.
 *
 * DISEÑO CLAVE: se ata a `document_number`, NO a `user_id`.
 * Si alguien crea una cuenta nueva con el mismo documento,
 * el sistema detecta que ya usó su trial/publicación gratis.
 * El document_number se cruza contra kyc_verifications.
 */
@Entity('trial_usage')
export class TrialUsage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 512, unique: true })
  @Index()
  document_number: string;

  @Column({ type: 'enum', enum: TrialType })
  trial_type: TrialType;

  @CreateDateColumn({ type: 'timestamp' })
  used_at: Date;
}
