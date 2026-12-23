# NovaMarket — Frontend

Aplicación web de comercio electrónico tecnológico.
Talently Lab — Equipo 2602.

## Estado del MVP

Frontend integrado con la API REST de NovaMarket.
QA funcional del MVP aprobado el 22 de diciembre de 2026.

La aplicación dispone de dos modos de funcionamiento:

- DEMO: datos locales y compras simuladas.
- Full Stack: integración con Backend y PostgreSQL.

## Tecnologías

- React 19.
- Vite 8.
- JavaScript.
- React Router 7.
- Context API.
- CSS responsive.
- ESLint.
- localStorage.
- Git y GitHub.

## Funcionalidades implementadas

### Inicio y catálogo

- Carrusel responsive.
- Navegación por categorías.
- Productos destacados.
- Catálogo ampliado de 27 productos en QA.
- Búsqueda y filtros múltiples.
- Filtros por categoría, marca, uso, color, precio y stock.
- Ordenamiento y paginación.
- Etiquetas de filtros activos.
- Estados de carga, error y resultados vacíos.

### Detalle de producto

- Galería de imágenes.
- Información de precio y disponibilidad.
- Selector de cantidades.
- Validación de stock.
- Productos relacionados.

### Carrito y checkout

- Carrito local y carrito autenticado.
- Agregado y eliminación de productos.
- Actualización de cantidades.
- Vaciado del carrito con confirmación.
- Cálculo de subtotales y total.
- Checkout en tres pasos.
- Confirmación de pedidos simulados.
- Checkout de invitados sujeto a configuración QA.

### Autenticación

- Registro de clientes.
- Inicio y cierre de sesión.
- Gestión de sesión mediante AuthContext.
- Autenticación JWT.
- Rutas protegidas por roles.
- Menú de perfil responsive.
- Historial de pedidos del cliente.

### Administración

- Panel administrativo.
- Gestión de productos.
- Actualización de precios y stock.
- Activación y desactivación de productos.
- Consulta y gestión de pedidos.

## Arquitectura

| Directorio | Responsabilidad |
|---|---|
| public/ | Recursos públicos |
| src/assets/ | Imágenes y recursos visuales |
| src/components/ | Componentes reutilizables |
| src/context/ | Estado global y sesión |
| src/data/ | Datos DEMO y recursos del catálogo |
| src/pages/ | Vistas de la aplicación |
| src/services/ | Comunicación con la API |
| src/utils/ | Funciones auxiliares |
| src/routes/ | Documentación y organización de rutas |

La navegación principal se configura en src/App.jsx.
La inicialización de React se realiza en src/main.jsx.

## Gestión del estado

### CartContext

Centraliza las operaciones del carrito, cantidades,
totales y persistencia local en el modo correspondiente.

El carrito autenticado utiliza los servicios del Backend.

### AuthContext

Gestiona la sesión, autenticación y datos del usuario.

### Estado local

Se utiliza para formularios, filtros, galerías,
selectores de cantidades y estados de interfaz.

Los precios definitivos, permisos, disponibilidad y
creación de pedidos Full Stack se validan en Backend.

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| / | Inicio | Público |
| /productos | Catálogo | Público |
| /productos/:id | Detalle | Público |
| /carrito | Carrito | Público |
| /checkout | Checkout | Según sesión y modo |
| /confirmacion | Confirmación | Según flujo de compra |
| /login | Inicio de sesión | Público |
| /registro | Registro | Público |
| /mis-pedidos | Historial de pedidos | Cliente |
| /admin | Panel administrativo | Administrador |
| /admin/productos | Gestión de productos | Administrador |
| /admin/pedidos | Gestión de pedidos | Administrador |
| /acceso-denegado | Acceso denegado | Público |
| * | Página no encontrada | Público |

## Instalación

Entorno utilizado durante el cierre técnico:

- Node.js 22.24.0.
- npm 10.9.9.

Desde Git Bash:

```bash
git clone https://github.com/NovaMarket-2602/NovaMarket.git
cd NovaMarket/frontend
npm ci
```

Utilizar la rama de entrega acordada por el equipo.

## Variables de entorno

| Variable | Descripción |
|---|---|
| VITE_USAR_API | Habilita la integración con Backend |
| VITE_API_URL | URL base del Backend |
| VITE_CATALOGO_AMPLIADO | Habilita recursos del catálogo ampliado |
| VITE_TRACKING_QA | Habilita instrumentación de pruebas |

Las variables VITE_ son públicas en el navegador.
Nunca deben contener contraseñas ni claves privadas.

### Modo DEMO

Desde frontend:

```bash
VITE_USAR_API=false npm run dev
```

### Modo Full Stack local

Con el Backend previamente configurado y ejecutándose:

```bash
VITE_USAR_API=true VITE_API_URL=http://localhost:3000 npm run dev
```

El origen indicado por Vite debe estar autorizado
en FRONTEND_URL del Backend.

## Verificaciones

Desde frontend:

```bash
npm run lint
npm run build
npm run preview
```

## Analítica QA

Eventos instrumentados:

- view_item_list
- view_item
- filter_applied
- add_to_cart
- remove_from_cart
- view_cart
- begin_checkout
- purchase

La instrumentación de pruebas no implica una conexión
con Google Analytics ni con otro proveedor externo.

## Despliegue

- Plataforma: Vercel.
- Framework: Vite.
- Directorio de aplicación: frontend.
- Directorio de salida: dist.
- Configuración de navegación SPA: vercel.json.

La URL definitiva se documentará una vez aprobada
y verificada por el equipo.

## Seguridad y alcance

- No se procesan pagos reales.
- No incorporar secretos en variables VITE_.
- No publicar credenciales de cuentas QA.
- La protección visual de rutas no sustituye
  la autorización realizada por el Backend.

## Equipo

Talently Lab — Equipo 2602.

Desarrollo Frontend inicial: Cristina Carrizo.

Proyecto colaborativo con participación de Frontend,
Backend, UX/UI, QA, Marketing, Data Analytics y PM.

## Documentación relacionada

- [Proyecto principal](../README.md)
- [Backend](../backend/README.md)

---

NovaMarket — Tecnología, innovación y experiencia digital.
