# NovaMarket — Backend

API REST para el comercio electrónico tecnológico NovaMarket.

Talently Lab — Equipo 2602.

## Estado del MVP

Backend integrado con Frontend y PostgreSQL.
QA funcional del MVP aprobado el 22 de diciembre de 2026.

Despliegue remoto de QA mediante Render y Neon.

Las compras y los pagos son simulados.

## Tecnologías

- Node.js.
- Express 4.
- PostgreSQL.
- pg.
- JWT.
- bcryptjs.
- dotenv.
- Helmet.
- CORS.
- express-validator.
- express-rate-limit.
- Brevo para correos transaccionales de QA.

## Arquitectura

```text
backend/
├── server.js
├── package.json
├── package-lock.json
├── .env.example
├── public/
└── src/
    ├── app.js
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    └── scripts/
```

## Modelo de datos

| Entidad | Responsabilidad |
|---|---|
| users | Usuarios y roles |
| categories | Categorías de productos |
| products | Catálogo, precios y stock |
| carts | Carritos de usuarios |
| cart_items | Productos del carrito |
| orders | Pedidos y estados |
| order_items | Detalle histórico de pedidos |

El catálogo ampliado incorpora metadatos de productos,
archivado y configuración opcional de inventario.

Las migraciones deben revisarse antes de ejecutarse.
No aplicar borradores directamente sobre producción.

## Endpoints

### Autenticación

| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/auth/register | Público |
| POST | /api/auth/login | Público |
| GET | /api/auth/me | JWT |
| POST | /api/auth/logout | JWT |

### Catálogo

| Método | Ruta | Acceso |
|---|---|---|
| GET | /api/categories | Público |
| POST | /api/categories | Administrador |
| GET | /api/products | Público |
| GET | /api/products/:id | Público |

### Carrito

| Método | Ruta | Acceso |
|---|---|---|
| GET | /api/cart/items | JWT |
| POST | /api/cart/items | JWT |
| PUT | /api/cart/items/:id | JWT |
| DELETE | /api/cart/items/:id | JWT |
| DELETE | /api/cart | JWT |

### Checkout

| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/checkout | JWT |
| POST | /api/checkout/guest | QA restringido |

### Pedidos

| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/orders | JWT |
| GET | /api/orders | JWT |
| GET | /api/orders/:id | JWT |
| PUT | /api/orders/:id/status | Administrador |

### Administración

| Método | Ruta | Acceso |
|---|---|---|
| GET | /api/admin/products | Administrador |
| POST | /api/admin/products | Administrador |
| PUT | /api/admin/products/:id | Administrador |
| DELETE | /api/admin/products/:id | Administrador |
| GET | /api/admin/orders | Administrador |
| PUT | /api/admin/orders/:id/status | Administrador |

Los endpoints administrativos requieren autenticación
JWT y autorización por rol.

## Instalación

Entorno utilizado durante el cierre técnico:

- Node.js 22.24.0.
- npm 10.9.9.
- PostgreSQL.

Desde la raíz del repositorio, en Git Bash:

```bash
cd backend
npm ci
cp -n .env.example .env
```

Completar el archivo .env con una configuración propia
de desarrollo o QA.

No utilizar credenciales compartidas públicamente.

## Variables de entorno

### Servidor y autenticación

| Variable | Descripción |
|---|---|
| PORT | Puerto del servidor |
| NODE_ENV | Entorno de ejecución |
| FRONTEND_URL | Origen autorizado mediante CORS |
| JWT_SECRET | Clave privada de autenticación |
| JWT_EXPIRES_IN | Duración de los tokens |
| TRUST_PROXY_HOPS | Configuración de proxies confiables |

### PostgreSQL

| Variable | Descripción |
|---|---|
| DATABASE_URL | Cadena de conexión PostgreSQL |
| DB_HOST | Servidor de base de datos local |
| DB_PORT | Puerto PostgreSQL |
| DB_NAME | Nombre de la base |
| DB_USER | Usuario de conexión |
| DB_PASSWORD | Contraseña de conexión |

Configurar la conexión correspondiente al entorno.
No utilizar una base de producción para pruebas.

### Configuración QA

| Variable | Descripción |
|---|---|
| SEED_QA | Habilitación controlada de datos QA |
| QA_ADMIN_PASSWORD | Contraseña del administrador de prueba |
| QA_CLIENT_PASSWORD | Contraseña del cliente de prueba |
| QA_GUEST_CHECKOUT_ENABLED | Habilitación del checkout remoto de invitados |

Mantener SEED_QA y QA_GUEST_CHECKOUT_ENABLED
deshabilitados salvo autorización expresa para pruebas.

### Correos transaccionales

| Variable | Descripción |
|---|---|
| EMAIL_MODE | Modo de funcionamiento del correo |
| EMAIL_FROM | Remitente según proveedor |
| EMAIL_PUBLIC_URL | URL pública utilizada en enlaces |
| EMAIL_ASSETS_URL | URL de recursos visuales del correo |
| EMAIL_QA_RECIPIENT | Destinatario autorizado de pruebas |
| BREVO_API_KEY | Clave privada de Brevo |
| BREVO_SENDER_EMAIL | Correo remitente autorizado |
| BREVO_SENDER_NAME | Nombre del remitente |
| RESEND_API_KEY | Clave del proveedor alternativo |

El modo de correo debe permanecer deshabilitado
hasta disponer de una configuración autorizada.

## Base de datos

El esquema inicial se encuentra en:

src/config/schema.sql

Para una base local nueva, revisar el esquema y
configurar previamente el usuario y sus permisos.

Ejemplo para una base de desarrollo autorizada:

```bash
createdb novamarket_dev
psql -d novamarket_dev -f src/config/schema.sql
```

Las herramientas createdb y psql deben estar disponibles
y configuradas para el servidor PostgreSQL correcto.

Las migraciones posteriores deben aplicarse en orden,
según el estado real del esquema.

El seed es opcional y debe ejecutarse exclusivamente
sobre una base de desarrollo o QA autorizada:

```bash
npm run seed
```

No ejecutar seeds ni migraciones sobre bases compartidas
sin autorización y respaldo previo.

## Ejecución

Desde backend:

```bash
npm run dev
```

Para iniciar sin modo observación:

```bash
npm start
```

Puerto local habitual: 3000.

Health check:

http://localhost:3000/api/health

## Seguridad

- Contraseñas protegidas mediante bcrypt.
- Autenticación JWT.
- Autorización por roles.
- Consultas SQL parametrizadas.
- Validación de entradas.
- Protección de endpoints administrativos.
- Restricción de acceso a pedidos ajenos.
- Cabeceras de seguridad mediante Helmet.
- CORS con origen autorizado.
- Límites de solicitudes.
- Conexión cifrada a PostgreSQL remoto.
- Validación de configuración de producción.

CORS no sustituye la autenticación ni la autorización.

Las credenciales y claves privadas deben mantenerse
fuera del repositorio.

## Pedidos y stock

El Backend valida los productos, cantidades,
precios y disponibilidad antes de confirmar pedidos.

La gestión de pedidos y stock utiliza transacciones.

El detalle del pedido conserva el precio unitario
correspondiente a la operación realizada.

La cancelación de pedidos contempla la restitución
de stock según las reglas implementadas.

## Checkout de invitados

Funcionalidad destinada a pruebas controladas de QA.

Incluye:

- Validación de productos y cantidades.
- Control de disponibilidad.
- Idempotencia.
- Transacciones de base de datos.
- Límites de solicitudes.
- Pedidos con pago simulado.

No habilitar esta funcionalidad en un entorno público
sin evaluar los riesgos de abuso y modificación de stock.

## Correos transaccionales

El servicio contempla:

- Correo de bienvenida.
- Confirmación de pedidos autenticados.
- Plantillas HTML.
- Recursos visuales.
- Integración con Brevo para QA.

Los envíos de prueba deben limitarse a destinatarios
autorizados mediante la configuración correspondiente.

No incorporar claves de proveedores al código fuente.

## Analítica comercial

La base de datos permite obtener información sobre:

- Cantidad de pedidos.
- Importes y ticket promedio.
- Estados de pedidos.
- Disponibilidad de stock.
- Categorías y atributos de productos.

Los indicadores deben considerar los estados de los
pedidos y distinguir las operaciones simuladas.

La medición completa del embudo de conversión requiere
una fuente de analítica adicional.

## Despliegue

- Backend: Render.
- PostgreSQL: Neon.
- Frontend: Vercel.

Utilizar variables privadas del proveedor de despliegue.

El entorno remoto actual corresponde a QA y no
representa una tienda con operaciones comerciales reales.

## Control de calidad

QA funcional del MVP aprobado el 22/12/2026.

Auditoría automatizada del historial Git realizada
el 23/12/2026 con Gitleaks 8.30.1:

- 102 commits analizados.
- Sin secretos detectados.

Estas comprobaciones no constituyen una certificación
integral de seguridad.

## Equipo

Talently Lab — Equipo 2602.

Proyecto colaborativo de simulación laboral.

## Documentación relacionada

- [Proyecto principal](../README.md)
- [Frontend](../frontend/README.md)

---

NovaMarket — Tecnología, innovación y experiencia digital.
