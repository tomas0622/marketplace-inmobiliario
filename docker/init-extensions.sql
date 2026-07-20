-- ===================================================================
-- Extensiones de PostgreSQL requeridas por el marketplace
-- Este script se ejecuta automáticamente al crear el contenedor.
-- ===================================================================

-- PostGIS: soporte para datos geoespaciales (ubicación de propiedades)
CREATE EXTENSION IF NOT EXISTS postgis;

-- pgvector: soporte para embeddings/vectores (Fase 2)
-- CREATE EXTENSION IF NOT EXISTS vector;

-- pgcrypto: funciones criptográficas (cifrado de datos sensibles)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- uuid-ossp: generación de UUIDs v4
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
