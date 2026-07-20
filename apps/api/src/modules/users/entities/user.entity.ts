import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { UserRole, DocumentType } from '@marketplace-inmobiliario/shared-types';

/**
 * User — Entidad de usuario.
 *
 * Representa a cualquier persona registrada en la plataforma.
 * El campo `role` determina qué puede hacer:
 * - comprador: buscar y contactar vendedores
 * - vendedor_independiente: publicar propiedades propias
 * - inmobiliaria: representante legal de una inmobiliaria
 * - admin: gestión de la plataforma
 *
 * Cumplimiento Habeas Data (Ley 1581/2012):
 * - data_consent: registro explícito del consentimiento
 * - document_number: se cifra a nivel de aplicación (AES-256)
 */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  @Index()
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password_hash: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.COMPRADOR })
  role: UserRole;

  @Column({ type: 'varchar', length: 255 })
  full_name: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string | null;

  @Column({ type: 'enum', enum: DocumentType, nullable: true })
  document_type: DocumentType | null;

  /**
   * Número de documento (cédula o NIT).
   * IMPORTANTE: este campo se cifra a nivel de aplicación antes de guardarse
   * en la base de datos. El valor almacenado NO es el número en texto plano.
   * Para buscarlo, se debe cifrar el valor buscado y comparar.
   */
  @Column({ type: 'varchar', length: 512, unique: true, nullable: true })
  @Index()
  document_number: string | null;

  // --- Cumplimiento Habeas Data (Ley 1581 de 2012) ---

  /** El usuario aceptó explícitamente el tratamiento de datos personales */
  @Column({ type: 'boolean', default: false })
  data_consent: boolean;

  /** Fecha exacta en que aceptó — requerido para auditoría */
  @Column({ type: 'timestamp', nullable: true })
  data_consent_at: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
