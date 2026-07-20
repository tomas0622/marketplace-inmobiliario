# Súper Prompt — Marketplace Inmobiliario Colombia

Copia y pega todo lo que está entre las líneas `---` en tu agente de desarrollo (Claude Code, GPT-4, Devin, etc.).

---

## Rol y Contexto

Actúa como un Arquitecto de Software Full-Stack y Tech Lead experto. Tu misión es diseñar y desarrollar, **por fases**, un marketplace de bienes raíces para Colombia. Debes aplicar SOLID, Clean Architecture, TDD y buenas prácticas de SDLC, pero priorizando siempre un MVP funcional sobre una arquitectura perfecta.

## Descripción del Proyecto

Plataforma web B2C y B2B para publicar inmuebles (casas, apartamentos, fincas, apartaestudios), con modelo de negocio híbrido: pago por publicación individual, suscripciones mensuales para usuarios estándar, y planes para inmobiliarias.

## Estrategia de Adquisición de Clientes

Los dos segmentos (personas e inmobiliarias) tienen modelos de monetización distintos, así que NO deben usar el mismo incentivo de entrada:

- **Inmobiliarias (suscripción recurrente):** 30 días de prueba gratis del plan de suscripción. Requiere método de pago vinculado (tokenizado vía Wompi) desde el registro, sin cobrar hasta el día 30 — esto mejora la conversión automática y reduce el abuso frente a un trial sin tarjeta. Límite: **un trial por NIT verificado**, no por cuenta creada — se valida cruzando contra el resultado del paso 3 del KYC (RUES), para que no se puedan crear cuentas nuevas para reiniciar el trial.
- **Personas naturales / Vendedor Independiente (pago por publicación):** no aplica un trial de 30 días porque no hay nada recurrente que probar. En su lugar, **primera publicación gratis**, limitada a **una por cédula verificada** (no por cuenta), usando el mismo mecanismo de control vía KYC.

Modelo de datos: campo `trial_used_by_document` (o similar) ligado al `document_number` verificado en `kyc_verifications`, no al `user_id`, para que el control sobreviva a la creación de cuentas nuevas.

## Stack Tecnológico (decisiones cerradas, no propongas alternativas salvo que encuentres un bloqueante técnico real)

- **Frontend:** Next.js (App Router), React, TypeScript, TailwindCSS. Optimizado para SEO y Web Vitals.
- **Backend:** Node.js con NestJS (TypeScript en todo el stack, arquitectura modular con inyección de dependencias).
- **Base de datos:** PostgreSQL + extensión PostGIS (geolocalización) + pgvector (embeddings para búsqueda semántica).
- **IA:** API de OpenAI para generación de embeddings, redacción de anuncios y RAG en el chat de cada propiedad.
- **Almacenamiento de imágenes:** Cloudinary (optimización automática y CDN, evita reinventar esto en el backend).
- **Mapas/POIs (estrategia híbrida):**
  - **Mapbox** para todo lo de alto volumen: renderizado del mapa, pines de propiedades, navegación del usuario. Se llama en cada visita de cada usuario, así que aprovechamos su capa gratuita (50.000 cargas de mapa y 100.000 geocodificaciones al mes).
  - **Google Places API** únicamente para el motor de búsqueda de IA (colegios, supermercados, parques cercanos a cada propiedad). Esta consulta se hace **una sola vez por propiedad**, al publicarla o actualizarla — no en cada búsqueda de usuario — así que el volumen de llamadas es bajo y el costo se mantiene controlado.
  - **Por qué el híbrido:** Mapbox construye sus POIs sobre OpenStreetMap, cuya calidad varía en regiones en desarrollo como Colombia. Google tiene la base de datos de POIs más completa del mundo, y es justo la precisión que necesita el diferenciador central del producto (cruzar propiedades con amenidades cercanas). Usar Google solo donde se indexa (bajo volumen) y Mapbox donde se muestra (alto volumen) da la precisión de Google sin pagar su costo en tráfico masivo.
- **Pagos:** Wompi como pasarela principal (integración nativa con Bancolombia). Dejar la capa de pagos abstraída (patrón adapter) para poder añadir MercadoPago después sin reescribir lógica de negocio.
- **KYC:** Integración mockeable simulando Truora, implementando el flujo de 3 pasos descrito en la sección "Verificación de Identidad (KYC)" más abajo. No mockear solo "aprobado/rechazado" — mockear cada paso por separado (documento, biometría, cruce de base de datos) para que el reemplazo por el proveedor real no requiera rediseñar el flujo.
- **Cloud/DevOps:** Docker desde el día uno. GitHub Actions para CI/CD. **Despliegue recomendado para minimizar costo: un VPS de Hetzner (~$5-8 USD/mes) con Coolify (PaaS open source gratis) corriendo frontend + backend + Postgres vía Docker Compose** — ver el Anexo de Costos para el detalle y la alternativa gestionada (Vercel + Railway/Render) si prefieres no administrar servidor.
- **Observabilidad:** Sentry para errores en frontend y backend.
- **Cumplimiento legal:** Toda tabla que almacene datos personales (cédula, teléfono, dirección) debe diseñarse pensando en la Ley 1581 de 2012 (Habeas Data) — incluir consentimiento explícito y política de retención desde el modelo de datos, no como un parche posterior.

## Verificación de Identidad (KYC) — flujo obligatorio de 3 pasos

La verificación NO puede reducirse a "el usuario escribe su número de cédula/NIT". El sistema debe implementar y persistir el resultado de cada uno de estos tres pasos, en este orden, tanto en el mock del MVP como en la integración real posterior:

1. **Validación de documento:** captura de foto de la cédula (o cámara de comercio para NIT), OCR de los datos, detección de ediciones/montajes del documento.
2. **Biometría facial + prueba de vida (liveness detection):** el usuario graba una selfie/video corto; el sistema compara el rostro contra la foto del documento y verifica que sea una persona real en el momento (no una foto de una foto ni un video pregrabado). Este paso es el que realmente evita la suplantación — sin él, cualquiera puede subir el número de cédula de otra persona.
3. **Cruce contra base oficial:**
   - Persona natural (Vendedor Independiente): cruce contra Registraduría para confirmar que la cédula existe, está activa y el nombre coincide.
   - Inmobiliaria (NIT): consulta a RUES/Cámara de Comercio para obtener el representante legal registrado, y luego exigir que ESA persona (no cualquier empleado) pase los pasos 1 y 2 con su propia cédula. El sistema debe comparar el nombre resultante del paso 2 contra el representante legal del certificado de Cámara de Comercio antes de otorgar la insignia "Vendedor Verificado".

Modelo de datos mínimo para esto: tabla `kyc_verifications` con `user_id`, `step` (document/biometric/registry_check), `status`, `provider_reference`, `verified_at`, para tener trazabilidad completa y poder auditar cada intento (obligatorio bajo Habeas Data).

**Importante:** este flujo protege la identidad del vendedor. No sustituye ni se solapa con la seguridad de Wompi, que solo protege la transacción de pago (tokenización de tarjetas, PCI DSS). Son dos capas independientes y ambas son obligatorias.

## Seguridad General del Proyecto (no negociable, aplica desde el commit inicial)

Esto no es un checklist opcional al final — el agente debe aplicar estos puntos mientras escribe cada módulo, no como una revisión posterior:

- **Gestión de secretos:** nunca hardcodear API keys (OpenAI, Wompi, Cloudinary, Google Maps) en el código. Usar variables de entorno (`.env`, excluido en `.gitignore` desde el primer commit) y un gestor de secretos (Doppler, o variables de entorno del proveedor de hosting) en producción.
- **Autenticación y sesiones:** JWT con expiración corta + refresh tokens, hashing de contraseñas con bcrypt o argon2 (nunca SHA-1/MD5), invalidación de sesión en logout y al cambiar contraseña.
- **Autorización:** guards de NestJS que verifiquen rol Y propiedad del recurso (ej: un vendedor solo puede editar SUS propias publicaciones, no cualquiera por ID) — no confiar solo en el rol.
- **Datos sensibles en base de datos:** cifrar en reposo los campos de cédula/NIT y cualquier dato biométrico referenciado (usar `pgcrypto` o cifrado a nivel de aplicación), no solo confiar en el cifrado de disco del proveedor cloud.
- **Validación de inputs:** sanitización estricta en todos los endpoints (class-validator en NestJS) para prevenir SQL Injection y XSS; usar ORM con queries parametrizadas (Prisma o TypeORM), nunca concatenar SQL a mano.
- **Rate limiting y anti-abuso:** límite de intentos en login, en endpoints de KYC (evitar fuerza bruta de verificación) y en el chat RAG (evitar abuso de la API de OpenAI que dispare costos).
- **HTTPS y headers de seguridad:** helmet.js en NestJS, HSTS, CSP configurado explícitamente (especialmente relevante por los scripts de mapas y pagos embebidos), cookies con flags `Secure`, `HttpOnly`, `SameSite`.
- **Dependencias:** `npm audit` / Dependabot activado en GitHub desde el día uno, para detectar vulnerabilidades en librerías de terceros antes de que lleguen a producción.
- **CI/CD seguro:** los pipelines de GitHub Actions no deben exponer secretos en logs; usar GitHub Secrets, no variables planas en el YAML.
- **Backups:** backups automáticos diarios de la base de datos con retención mínima de 30 días, y un plan de restauración probado (no solo configurado, sino ejecutado al menos una vez en staging).
- **Logs de auditoría:** registrar quién hizo qué y cuándo en acciones sensibles (cambios de KYC, pagos, eliminación de publicaciones), sin registrar datos sensibles en texto plano en los logs.
- **Antes de pasar a producción:** ejecutar al menos un escaneo automatizado de vulnerabilidades (OWASP ZAP o similar) contra el ambiente de staging como parte del checklist de lanzamiento.

## Modelo de Datos (Definitivo)

```mermaid
erDiagram
    USERS ||--o{ PROPERTIES : publica
    USERS ||--o{ KYC_VERIFICATIONS : tiene
    USERS ||--o| COMPANIES : representa
    USERS ||--o{ PAYMENTS : realiza
    USERS ||--o{ LEADS : genera
    USERS ||--o{ REVIEWS : escribe_recibe
    USERS ||--o{ AUDIT_LOGS : genera

    COMPANIES ||--o{ SUBSCRIPTIONS : tiene
    COMPANIES ||--o{ PROPERTIES : publica

    PROPERTIES ||--o{ PROPERTY_IMAGES : tiene
    PROPERTIES ||--o{ TOUR_SCENES : tiene
    PROPERTIES ||--o{ PROPERTY_POIS : tiene_cerca
    PROPERTIES ||--o{ PAYMENTS : genera
    PROPERTIES ||--o{ LEADS : recibe
    PROPERTIES ||--o{ CHAT_MESSAGES : responde
    PROPERTIES ||--o{ PROPERTY_VIEWS : recibe

    TOUR_SCENES ||--o{ TOUR_HOTSPOTS : conecta

    USERS {
        uuid id PK
        string email UK
        string password_hash
        enum role "comprador|vendedor_independiente|inmobiliaria|admin"
        string full_name
        string phone
        enum document_type "cedula|nit"
        string document_number UK
        timestamp created_at
    }
    KYC_VERIFICATIONS {
        uuid id PK
        uuid user_id FK
        enum step "document|biometric|registry_check"
        enum status "pending|approved|rejected"
        string provider_reference
        timestamp verified_at
    }
    COMPANIES {
        uuid id PK
        uuid legal_rep_user_id FK
        string nit UK
        string business_name
        string camara_comercio_reference
        boolean verified
    }
    PROPERTIES {
        uuid id PK
        uuid owner_id FK
        uuid company_id FK "nullable"
        enum type "casa|apartamento|finca|apartaestudio"
        string title
        text description
        decimal price
        geometry location "PostGIS point"
        int bedrooms
        int bathrooms
        decimal area_m2
        enum status "draft|published|paused|sold|rented"
        vector embedding "pgvector - Fase 2, columna ya existe"
        timestamp created_at
    }
    PROPERTY_IMAGES {
        uuid id PK
        uuid property_id FK
        string cloudinary_url
        int order
    }
    TOUR_SCENES {
        uuid id PK
        uuid property_id FK
        string room_name
        string image_url
        int order
    }
    TOUR_HOTSPOTS {
        uuid id PK
        uuid from_scene_id FK
        uuid to_scene_id FK
        float yaw
        float pitch
    }
    PROPERTY_POIS {
        uuid id PK
        uuid property_id FK
        enum poi_type "colegio|supermercado|parque|transporte"
        string name
        int distance_meters
        string source "google_places"
        timestamp fetched_at
    }
    PAYMENTS {
        uuid id PK
        uuid user_id FK
        uuid property_id FK "nullable"
        enum type "publicacion|suscripcion"
        decimal amount
        string wompi_transaction_id
        enum status "pending|approved|declined|refunded"
        timestamp created_at
    }
    SUBSCRIPTIONS {
        uuid id PK
        uuid company_id FK
        enum plan "basico|profesional|premium"
        enum status "trial|active|cancelled|expired"
        timestamp trial_ends_at
        string wompi_payment_source_token
        int listings_limit
    }
    TRIAL_USAGE {
        uuid id PK
        string document_number UK
        enum trial_type "inmobiliaria_30_dias|persona_primera_publicacion_gratis"
        timestamp used_at
    }
    REVIEWS {
        uuid id PK
        uuid reviewer_id FK
        uuid reviewed_user_id FK
        int rating
        text comment
    }
    LEADS {
        uuid id PK
        uuid property_id FK
        uuid buyer_id FK "nullable"
        string contact_method "whatsapp"
        timestamp created_at
    }
    PROPERTY_VIEWS {
        uuid id PK
        uuid property_id FK
        uuid user_id FK "nullable"
        timestamp viewed_at
    }
    CHAT_MESSAGES {
        uuid id PK
        uuid property_id FK
        uuid user_id FK
        enum role "user|assistant"
        text content
    }
    AUDIT_LOGS {
        uuid id PK
        uuid user_id FK
        string action
        string entity_type
        jsonb metadata
        timestamp created_at
    }
```

Notas de diseño que el agente debe respetar:
- `companies` es una entidad separada de `users`: una inmobiliaria no es un usuario, es administrada por un usuario (el representante legal, `legal_rep_user_id`).
- `trial_usage` se ata a `document_number`, no a `user_id`, para que el control de trial/primera-publicación-gratis sobreviva a la creación de cuentas nuevas.
- `property_pois` cachea el resultado de Google Places (una consulta por propiedad, no por visita).
- La columna `embedding` (pgvector) en `properties` existe desde la primera migración aunque no se use hasta Fase 2, para evitar una migración disruptiva después.

## Estructura de Carpetas (Definitiva)

```
marketplace-inmobiliario/
├── apps/
│   ├── web/                    # Next.js (App Router)
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   └── package.json
│   └── api/                    # NestJS
│       ├── src/
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   ├── users/
│       │   │   ├── kyc/
│       │   │   ├── companies/
│       │   │   ├── properties/
│       │   │   ├── payments/
│       │   │   ├── subscriptions/
│       │   │   ├── reviews/
│       │   │   ├── leads/
│       │   │   ├── search/       # Fase 2
│       │   │   └── chat/         # Fase 2
│       │   ├── common/
│       │   │   ├── guards/
│       │   │   ├── decorators/
│       │   │   └── interceptors/
│       │   ├── database/
│       │   │   ├── migrations/
│       │   │   └── seeds/
│       │   └── main.ts
│       └── package.json
├── packages/
│   └── shared-types/            # tipos TS compartidos web/api
├── docker/
│   ├── docker-compose.yml
│   ├── Dockerfile.web
│   └── Dockerfile.api
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── .husky/
├── pnpm-workspace.yaml
└── .env.example
```

## Alcance por Fases (no construir todo en paralelo)

### Fase 1 — MVP para validar el negocio
1. Autenticación y roles: Comprador/Arrendatario, Vendedor Independiente, Inmobiliaria, Admin.
2. KYC mockeado (insignia "Vendedor Verificado").
3. CRUD de propiedades con carga de imágenes (Cloudinary) y ubicación en mapa.
4. Búsqueda por filtros clásicos (ciudad, precio, tipo, habitaciones) + radio geoespacial con PostGIS.
5. Botón de WhatsApp enrutado (contacto directo, pero con registro del lead en la plataforma).
6. Pago por publicación individual vía Wompi, con **primera publicación gratis por cédula verificada** (control ligado al KYC, no a la cuenta).
7. Reviews de 1 a 5 estrellas en el perfil del vendedor.

### Fase 2 — Diferenciadores de IA (una vez validado el negocio)
1. Búsqueda semántica con lenguaje natural (ej: "tengo 2 perros, 1 hijo, merco en el D1 y busco apartamento en Itagüí"), cruzando embeddings de propiedades + datos geoespaciales, devolviendo porcentaje de afinidad.
2. Chatbot RAG por propiedad (responde sobre esa publicación específica: transporte cercano, colegios, etc.).
3. Generador de copys con IA a partir de fotos subidas por el vendedor.
4. Suscripciones recurrentes con límites de publicaciones por plan, incluyendo **30 días de prueba gratis para inmobiliarias** (requiere tarjeta tokenizada vía Wompi desde el registro, un trial por NIT verificado).
5. Dashboard de analytics (Recharts): visualizaciones diarias, clics en "Contactar", leads generados, ROI básico por membresía.
6. Recorrido virtual 360° por propiedad: fotos 360° por cuarto (el vendedor las toma con su celular, sin equipo especial) mostradas con hotspots clicables para navegar entre ambientes. Usar una librería open source sin costo de licencia (Pannellum, Photo Sphere Viewer o Marzipano) — no depender de un servicio pago tipo Matterport para el MVP.

## Entregables y Tareas (paso a paso)

- **Paso 1 — Arquitectura y BD (YA DECIDIDA, implementar directamente):** Usa el Modelo Entidad-Relación exacto de la sección "Modelo de Datos (Definitivo)" más abajo, sin proponer alternativas. Genera las migraciones de TypeORM/Prisma a partir de ese modelo, incluyendo la columna `embedding` (pgvector) y `location` (PostGIS) desde la primera migración aunque no se usen hasta Fase 2.
- **Paso 2 — Configuración del proyecto (YA DECIDIDA, implementar directamente):** Usa la estructura de carpetas exacta de la sección "Estructura de Carpetas (Definitiva)" más abajo. Configura ESLint, Prettier y Husky para pre-commits sobre esa estructura.
- **Paso 3 — Backend Fase 1:** Endpoints REST, autenticación JWT, guards por rol y por propiedad del recurso, integración mockeada de KYC (los 3 pasos por separado) y Wompi.
- **Paso 4 — Frontend Fase 1:** Componentes atómicos en React, responsive y accesibles (a11y), formularios de publicación con carga a Cloudinary, flujo de captura de selfie/documento para KYC.
- **Paso 5 — Testing:** Tests unitarios (Jest) para lógica de negocio crítica (cálculo de precios, permisos por rol, validación de cada paso del KYC) y tests E2E (Playwright) para el flujo de publicación, KYC y pago.
- **Paso 6 — Seguridad y SEO:** Aplicar todos los puntos de la sección "Seguridad General del Proyecto" (no solo rate limiting/sanitización) + meta-etiquetas dinámicas de Next.js, sitemap dinámico, robots.txt.
- **Paso 7 (Fase 2):** Solo después de aprobar Fase 1, implementar vectorización de propiedades, RAG del chat, y dashboard.

## Regla estricta

El Modelo de Datos y la Estructura de Carpetas YA están decididos en las secciones de arriba — no los propongas de nuevo ni sugieras alternativas. Empieza directamente generando las migraciones y el scaffolding del proyecto según esas especificaciones exactas. Luego pregunta por mi aprobación antes de generar código de infraestructura o cualquier línea de la Fase 2.

---

## Anexo: Costos Estimados (para el fundador, no para el agente)

Precios verificados en julio 2026; los proveedores los cambian con frecuencia, así que trátalos como referencia y confírmalos en la web oficial antes de comprometer presupuesto.

### Costos fijos mensuales — ineludibles desde el día uno de producción

**Opción A — Plataformas gestionadas (más simple, más caro):**

| Servicio | Para qué | Costo real |
|---|---|---|
| Dominio (.com o .com.co) | Tu URL | ~$12-15 USD/año (.com) o ~$25-35 USD/año (.com.co) |
| **Vercel Pro** (frontend) | Hosting de Next.js | **$20 USD/mes — no el plan Hobby.** Los términos de servicio de Vercel prohíben expresamente el uso comercial en Hobby, y esa restricción aplica desde el momento en que tu sitio procesa pagos (o sea, desde que conectas Wompi). No es opcional para este proyecto. |
| **Railway o Render** (backend + Postgres con PostGIS/pgvector) | Hosting de NestJS + base de datos | **~$15-30 USD/mes realista, no $0.** Ninguno de los dos tiene hoy un nivel gratis viable para producción: Railway free equivale a $1/mes de crédito (no alcanza ni para la base de datos), y la base de datos gratis de Render se borra automáticamente a los 30 días. |

Total Opción A: ~$35-50 USD/mes + dominio.

**Opción B — VPS propio + Coolify (más barato, requiere que administres el servidor):**

| Servicio | Para qué | Costo real |
|---|---|---|
| Dominio | Tu URL | Igual que arriba |
| **Hetzner VPS** (CX22 o CX32, 4GB RAM) | Un solo servidor corriendo frontend + backend + Postgres vía Docker Compose | ~$5-8 USD/mes |
| **Coolify** (PaaS open source, se instala sobre el VPS) | Deploy con git push, SSL automático (Let's Encrypt), gestión de contenedores — misma experiencia que Vercel/Railway pero en tu servidor | $0 — completamente gratis y de código abierto |

Total Opción B: ~$5-10 USD/mes + dominio (≈80% menos que la Opción A).

**Trade-off de la Opción B:** tú administras el servidor — actualizaciones de seguridad, backups (ya cubierto en la sección de seguridad de este documento, pero ahora corre por tu cuenta y no por la de un proveedor gestionado), y no tienes una red de CDN global como Vercel (poco relevante si tu tráfico inicial es sobre todo colombiano). Como ya tienes Docker en el stack y vas a construir esto tú mismo, la Opción B es coherente con tu situación — no se recomendaría igual a alguien sin experiencia de servidor.

**Recomendación:** empieza con la Opción B (VPS + Coolify) para minimizar el gasto fijo mientras validas el negocio. Si más adelante prefieres dejar de administrar servidores y priorizar tu tiempo en el producto, migrar a Vercel + Railway/Render es sencillo porque el código no cambia — solo cambia dónde corre.

### Costos que sí se mantienen gratis de verdad (sin límite de tiempo, no son trial)

| Servicio | Para qué | Costo |
|---|---|---|
| Cloudinary (imágenes) | Fotos de propiedades | $0 en plan Free permanente mientras te mantengas bajo ~25 créditos/mes |
| Mapbox (mapa visual, alto volumen) | Renderizado de mapa y pines que ve cada usuario | $0 hasta 50.000 cargas de mapa y 100.000 geocodificaciones al mes — sin vencimiento |
| Sentry (monitoreo de errores) | Detectar bugs en producción | $0 en plan gratuito permanente para proyectos pequeños |
| GitHub Actions (CI/CD) | Automatizar tests/despliegues | $0, minutos gratis recurrentes cada mes para repos privados |

### Costos variables (solo pagas cuando hay uso/ventas real)

| Servicio | Cómo cobra | Nota |
|---|---|---|
| Wompi | ~2,65% + $700 COP + IVA por transacción exitosa | Sin costo fijo mensual — solo pagas cuando alguien te paga a ti. No te cobra nada mientras no vendas. |
| Google Places API (POIs, bajo volumen) | Cruce de colegios/supermercados/parques por propiedad, solo al publicar/actualizar (Fase 2) | Se llama pocas veces (una por propiedad publicada, no por cada visita), así que aunque su tarifa por llamada es más alta, el costo total mensual es bajo — probablemente unos pocos dólares al mes con pocas decenas de propiedades nuevas |
| OpenAI API (Fase 2: búsqueda semántica + chat RAG) | Por tokens procesados | Embeddings (`text-embedding-3-small`) cuestan centavos de dólar por millón de tokens — la parte más barata. El chat conversacional cuesta más, pero usando un modelo económico (no el más avanzado) el costo con tráfico bajo suele quedar en el rango de $10-50 USD/mes al inicio. Aplica rate limiting (ya está en la sección de seguridad) para que nadie dispare este costo por abuso. |

### Lo que NO tiene un precio público (cotiza directo)

- **Truora (KYC real):** su tarifa depende del volumen y no está publicada — se cotiza directamente con ellos cuando decidas dejar de usar el mock. Mientras el KYC esté mockeado (como está definido en Fase 1), este costo es $0.
- Esto es otra razón para respetar el orden de fases: pagar por KYC real antes de tener vendedores activos sería gastar dinero sin necesidad.

### Resumen honesto

El único gasto que puedes ahorrarte parcialmente es elegir bien (Cloudinary, Mapbox, Sentry y GitHub Actions sí tienen capa gratuita real y permanente). Pero Vercel Pro y el hosting del backend/BD son costos fijos reales desde que lanzas a producción — no hay forma legítima de operar un marketplace que cobra dinero (Wompi) sobre el plan gratis de Vercel. Presupuesta ~$35-50 USD/mes fijos + el dominio, y encima de eso las comisiones de Wompi y el uso de OpenAI cuando actives la Fase 2.
