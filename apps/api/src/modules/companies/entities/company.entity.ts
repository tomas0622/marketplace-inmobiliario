import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

/**
 * Company — Entidad de inmobiliaria.
 *
 * Una inmobiliaria NO es un usuario — es una entidad jurídica
 * administrada por un usuario (su representante legal, `legal_rep_user_id`).
 * El representante legal debe pasar el KYC completo para que la
 * inmobiliaria obtenga la insignia "Vendedor Verificado".
 */
@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  legal_rep_user_id: string;

  @OneToOne(() => User)
  @JoinColumn({ name: 'legal_rep_user_id' })
  legal_representative: User;

  @Column({ type: 'varchar', length: 20, unique: true })
  nit: string;

  @Column({ type: 'varchar', length: 255 })
  business_name: string;

  /** Referencia al certificado de Cámara de Comercio */
  @Column({ type: 'varchar', length: 255, nullable: true })
  camara_comercio_reference: string | null;

  @Column({ type: 'boolean', default: false })
  verified: boolean;
}
