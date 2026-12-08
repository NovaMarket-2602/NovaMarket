# NovaMarket - QA Checkout Invitado

## Datos generales

- Fecha: 07/12/2026
- Equipo: 2602
- Responsable: Cristina Carrizo
- Area: Full Stack
- Rama: feature/ajustes-equipo-2602
- Entorno: QA local

## Correcciones implementadas

- Eliminacion de mensajes contradictorios
  durante errores del checkout.
- Revalidacion de datos antes de reintentar.
- Manejo de errores de conexion en español.
- Conservacion de la clave de idempotencia.
- Conservacion del carrito ante errores.

## Regresion horaria

Pedido 4:
- Producto: Parlante P_03.
- Cantidad: 1.
- Total: 33150 ARS.
- UTC: 2026-12-07 23:59:10.
- Argentina: 2026-12-07 20:59:10.
- Frontend: 07/12/2026 20:59:10.
- Persistencia en PostgreSQL: aprobada.

## Regresion de compra exitosa

Pedido 5:
- Producto: Teclado P_04.
- Cantidad: 1.
- Total: 72250 ARS.
- Estado: pending.
- Pago: simulado.
- Vaciado del carrito: aprobado.

## Pruebas de conexion

- Simulacion Offline mediante Chrome DevTools.
- Visualizacion del mensaje de error: aprobada.
- Mensaje en español: aprobado.
- Ocultamiento de confirmacion: aprobado.
- Conservacion de datos del cliente: aprobada.
- Conservacion del carrito: aprobada.
- Pedidos adicionales durante Offline: ninguno.

## Inventario observado

- Parlante P_03: 40 unidades.
- Teclado P_04: 29 unidades.
- Auriculares P_05: 12 unidades.

## Regresion de idempotencia

Se repitio la solicitud del pedido 5
utilizando su clave original.

- HTTP: 200.
- Pedido recuperado: 5.
- Replayed: true.
- Pedidos antes: 5.
- Pedidos despues: 5.
- Stock antes: 29.
- Stock despues: 29.

Resultado: APROBADO.

## Calidad de codigo

- ESLint: aprobado.
- Build de produccion: aprobado.
- Modulos compilados: 78.

## Alcance y limitaciones

- Pruebas realizadas en PostgreSQL local.
- Neon no fue modificado.
- No se realizaron cobros reales.
- SEED_QA habilitado temporalmente.
- Archivo .env sin modificaciones.
- No se ejecuto nuevamente el seed.
- No se repitio la migracion de fechas.
- No se probaron solicitudes concurrentes.
- No se registro el stock previo a los
  pedidos originales 4 y 5.

## Pendientes de coordinacion

- Direccion y modalidad de entrega.
- Persistencia de datos de contacto del invitado.
- Confirmacion del alcance con el equipo.
- Regresion general del servicio API compartido.
- Despliegue posterior a validacion del equipo.
