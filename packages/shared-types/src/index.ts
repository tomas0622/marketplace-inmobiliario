// ===================================================================
// Tipos compartidos — Marketplace Inmobiliario
// ===================================================================
// Estos enums y tipos se usan tanto en el backend (NestJS) como en
// el frontend (Next.js) para mantener consistencia en todo el stack.
// ===================================================================

// --- Usuarios ---

/** Roles del sistema. Cada usuario tiene exactamente un rol. */
export enum UserRole {
  /** Persona que busca comprar o arrendar un inmueble */
  COMPRADOR = 'comprador',
  /** Persona natural que vende/arrienda sus propias propiedades */
  VENDEDOR_INDEPENDIENTE = 'vendedor_independiente',
  /** Representante legal de una inmobiliaria */
  INMOBILIARIA = 'inmobiliaria',
  /** Administrador de la plataforma */
  ADMIN = 'admin',
}

/** Tipo de documento de identidad colombiano */
export enum DocumentType {
  /** Cédula de ciudadanía — persona natural */
  CEDULA = 'cedula',
  /** Número de Identificación Tributaria — empresa */
  NIT = 'nit',
}

// --- Propiedades ---

/** Tipos de transacción */
export enum TransactionType {
  VENTA = 'venta',
  ARRIENDO = 'arriendo',
}

/** Tipos de inmueble disponibles en la plataforma */
export enum PropertyType {
  CASA = 'casa',
  APARTAMENTO = 'apartamento',
  FINCA = 'finca',
  APARTAESTUDIO = 'apartaestudio',
  HABITACION = 'habitacion',
}

/** Estados del ciclo de vida de una publicación */
export enum PropertyStatus {
  /** Borrador: el vendedor aún no la ha publicado */
  DRAFT = 'draft',
  /** Publicada y visible para compradores */
  PUBLISHED = 'published',
  /** Pausada temporalmente por el vendedor */
  PAUSED = 'paused',
  /** Vendida — ya no disponible */
  SOLD = 'sold',
  /** Arrendada — ya no disponible */
  RENTED = 'rented',
}

// --- KYC (Verificación de identidad) ---

/** Los 3 pasos obligatorios de verificación KYC */
export enum KycStep {
  /** Paso 1: Captura y validación del documento (cédula o NIT) */
  DOCUMENT = 'document',
  /** Paso 2: Biometría facial + prueba de vida */
  BIOMETRIC = 'biometric',
  /** Paso 3: Cruce contra base oficial (Registraduría o RUES) */
  REGISTRY_CHECK = 'registry_check',
}

/** Estado de cada paso de verificación */
export enum KycStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

// --- Pagos ---

/** Tipos de pago en la plataforma */
export enum PaymentType {
  /** Pago por publicar un inmueble individual */
  PUBLICACION = 'publicacion',
  /** Pago de suscripción mensual (inmobiliarias) */
  SUSCRIPCION = 'suscripcion',
}

/** Estados de una transacción de pago */
export enum PaymentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  DECLINED = 'declined',
  REFUNDED = 'refunded',
}

// --- Suscripciones ---

/** Planes de suscripción para inmobiliarias */
export enum SubscriptionPlan {
  BASICO = 'basico',
  PROFESIONAL = 'profesional',
  PREMIUM = 'premium',
}

/** Estados del ciclo de vida de una suscripción */
export enum SubscriptionStatus {
  /** Periodo de prueba de 30 días (requiere tarjeta tokenizada) */
  TRIAL = 'trial',
  /** Suscripción activa con cobro recurrente */
  ACTIVE = 'active',
  /** Cancelada por el usuario */
  CANCELLED = 'cancelled',
  /** Expirada por falta de pago */
  EXPIRED = 'expired',
}

// --- Trials y primera publicación gratis ---

/** Tipos de beneficio de primera vez (controlado por documento, no por cuenta) */
export enum TrialType {
  /** 30 días gratis para inmobiliarias (1 por NIT verificado) */
  INMOBILIARIA_30_DIAS = 'inmobiliaria_30_dias',
  /** Primera publicación gratis para personas naturales (1 por cédula verificada) */
  PERSONA_PRIMERA_PUBLICACION_GRATIS = 'persona_primera_publicacion_gratis',
}

// --- POIs (Puntos de interés) ---

/** Categorías de puntos de interés cercanos a una propiedad */
export enum PoiType {
  COLEGIO = 'colegio',
  SUPERMERCADO = 'supermercado',
  PARQUE = 'parque',
  TRANSPORTE = 'transporte',
}

// --- Chat ---

/** Roles en el chat RAG por propiedad */
export enum ChatMessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

// --- Contacto ---

/** Métodos de contacto disponibles para leads */
export enum ContactMethod {
  WHATSAPP = 'whatsapp',
}
