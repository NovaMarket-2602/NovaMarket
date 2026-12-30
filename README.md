# NovaMarket | E-commerce tecnológico

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express-API-000000?logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)
![QA](https://img.shields.io/badge/QA-MVP_aprobado-success)

## Sobre el proyecto

NovaMarket es una plataforma de comercio electrónico
orientada a productos tecnológicos y equipamiento para
trabajar, estudiar y jugar.

Desarrollada durante ocho semanas de simulación laboral
en Talently Lab — Equipo 2602.

El proyecto integra Frontend, Backend, UX/UI, QA,
Project Management, Marketing y Data Analytics.

## Estado del MVP

Actualización: 23 de diciembre de 2026.

| Área | Estado |
|---|---|
| Frontend | Implementado |
| Backend REST | Implementado |
| Base de datos PostgreSQL | Operativa en QA |
| Catálogo ampliado | 27 productos |
| Frontend remoto | Vercel |
| Backend remoto | Render |
| Base de datos remota | Neon |
| QA funcional del MVP | Aprobado el 22/12/2026 |
| Entrega final | 24/12/2026 |

El proyecto es educativo y utiliza operaciones simuladas.
No procesa pagos reales.

## Funcionalidades

### Experiencia de compra

- Inicio con carrusel y categorías.
- Catálogo de 27 productos en el entorno QA ampliado.
- Búsqueda, filtros múltiples y ordenamiento.
- Filtros por categoría, marca, uso, color, precio y stock.
- Paginación y etiquetas de filtros activos.
- Detalle de productos con galería de imágenes.
- Selector de cantidades y productos relacionados.
- Carrito de compras con validación de disponibilidad.
- Checkout en tres pasos.
- Confirmación de pedidos simulados.
- Checkout de invitados restringido a entornos QA autorizados.

### Gestión de usuarios

- Registro e inicio de sesión.
- Autenticación JWT.
- Persistencia de sesión.
- Rutas protegidas por roles.
- Menú de perfil responsive.
- Historial y detalle de pedidos propios.

### Administración

- Panel administrativo.
- Gestión de productos, precios y stock.
- Activación y desactivación de productos.
- Consulta y gestión de pedidos.
- Actualización de estados.
- Restitución de stock según las reglas de cancelación.

### Comunicaciones

- Correo de bienvenida.
- Confirmación de pedidos autenticados.
- Plantillas HTML de correo.
- Integración con Brevo para pruebas controladas.
- Envíos restringidos según configuración QA.

### Diseño y experiencia de usuario

- Interfaz responsive.
- Identidad visual de NovaMarket.
- Adaptación de los diseños de UX/UI.
- Recursos visuales optimizados mediante WebP.
- Estados de carga, error y resultados vacíos.
- Navegación adaptable a dispositivos móviles.

**Prototipo navegable de UX/UI**

[Ver prototipo de NovaMarket en Figma](https://www.figma.com/proto/zftOMb1CvF2CcpCq2rudB3/NovaMarket?node-id=376-8866&p=f&t=RULroCdZMONmRl6G-1&scaling=scale-down&content-scaling=fixed&page-id=18%3A5&starting-point-node-id=376%3A8866&show-proto-sidebar=1)

Diseño realizado por Jorgelina Báez (UX/UI Designer).

El prototipo constituye una referencia de diseño e incluye
propuestas de evolución futura que no forman parte del
alcance definitivo del MVP validado por QA.

## Tecnologías

| Área | Stack |
|---|---|
| Frontend | React 19, Vite 8, JavaScript, CSS |
| Navegación | React Router 7 |
| Estado global | Context API |
| Backend | Node.js, Express |
| API | REST |
| Base de datos | PostgreSQL |
| Autenticación | JWT, bcryptjs |
| Seguridad | Helmet, CORS, express-validator, rate limiting |
| Correos | Brevo |
| Despliegue | Vercel, Render, Neon |
| Versionado | Git, GitHub |

## Arquitectura

```text
Usuario
   |
Frontend — React + Vite
   |
API REST / JSON / JWT
   |
Backend — Node.js + Express
   |
PostgreSQL
```

## Estructura del repositorio

```text
NovaMarket/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── scripts/
│   ├── server.js
│   └── package.json
├── docs/
└── README.md
```

## Instalación

Requisitos:

- Git.
- Node.js 22.24.0 o una versión compatible.
- npm.
- PostgreSQL para el modo Full Stack.

Clonar el repositorio oficial:

```bash
git clone https://github.com/NovaMarket-2602/NovaMarket.git
cd NovaMarket
```

Utilizar la rama de entrega acordada por el equipo.

### Modo DEMO local

Desde la raíz del repositorio, en Git Bash:

```bash
cd frontend
npm ci
VITE_USAR_API=false npm run dev
```

Este modo utiliza datos de demostración y no requiere
conexión con PostgreSQL.

La autenticación y administración requieren el Backend.

### Modo Full Stack

Terminal 1 — Backend, desde la raíz:

```bash
cd backend
npm ci
cp -n .env.example .env
```

Configurar las variables de entorno y preparar una base
de datos autorizada siguiendo la documentación Backend.

```bash
npm run dev
```

Terminal 2 — Frontend, desde la raíz:

```bash
cd frontend
npm ci
VITE_USAR_API=true VITE_API_URL=http://localhost:3000 npm run dev
```

El origen del Frontend debe coincidir con FRONTEND_URL
en la configuración del Backend.

## Verificaciones Frontend

Desde frontend:

```bash
npm run lint
npm run build
```

## Seguridad

El MVP incorpora:

- Hash de contraseñas.
- Autenticación y autorización por roles.
- Consultas SQL parametrizadas.
- Validación de datos de entrada.
- Protección de endpoints administrativos.
- Restricciones de acceso a pedidos ajenos.
- CORS y cabeceras de seguridad.
- Límites de solicitudes.
- Transacciones para pedidos y stock.
- Idempotencia en el checkout de invitados.
- Validación de configuración de producción.

Las credenciales y archivos de entorno privados no deben
incorporarse al repositorio.

El checkout de invitados debe habilitarse únicamente
en entornos QA controlados.

## Control de calidad

El cierre funcional de QA del MVP fue informado
el 22 de diciembre de 2026, sin observaciones bloqueantes.

El 23 de diciembre se realizó una revisión automatizada
con Gitleaks 8.30.1:

- 102 commits analizados.
- Sin secretos detectados.
- Código de salida: 0.

Estos resultados corresponden a las revisiones realizadas
y no constituyen una certificación integral de seguridad.

## Analítica

Eventos instrumentados para pruebas:

- view_item_list
- view_item
- filter_applied
- add_to_cart
- remove_from_cart
- view_cart
- begin_checkout
- purchase

La instrumentación QA no equivale a una integración
con un proveedor externo de analítica.

Los indicadores comerciales se elaboran con datos
simulados y deben distinguirse de ventas reales.

## Despliegue

- Frontend: Vercel.
- Backend: Render.
- PostgreSQL: Neon.

El entorno Full Stack fue desplegado para QA.

**Aplicación pública:** [NovaMarket](https://novamarket-2602-demo.vercel.app)

Entorno demostrativo con pagos simulados.

## Documentación técnica

- [Frontend](frontend/README.md)
- [Backend](backend/README.md)

## Equipo

Talently Lab — Equipo 2602.

| Integrantes | Rol | LinkedIn |
|---|---|---|
| María Laura Filco | Project Manager | [Ver perfil](https://www.linkedin.com/in/lic-maria-laura-filco) |
| Rocío Alonso | Marketing | [Ver perfil](https://www.linkedin.com/in/rociolorenaalonso/) |
| Cristina Noemí Carrizo | Frontend & Backend Developer | [Ver perfil](https://www.linkedin.com/in/cristina-noem%C3%AD-carrizo-4aa29249/) |
| Jorgelina Báez | UX/UI Designer | [Ver perfil](https://www.linkedin.com/in/jorgelinabaez/) |
| Florencia Hinojosa | Data Analyst | [Ver perfil](https://www.linkedin.com/in/florencia-b-hinojosa-2b30ba228/) |
| Rocío Villalba | QA Tester | [Ver perfil](https://www.linkedin.com/in/rocio-villalba03/) |

## Licencia

Proyecto educativo de simulación laboral.
La licencia definitiva queda sujeta a confirmación
del equipo responsable.

---

**NovaMarket — Tecnología, innovación y experiencia digital.**
