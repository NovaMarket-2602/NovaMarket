# NovaMarket - Grupo 2602

## Correccion de fechas

Fecha: 07/12/2026

### Problema detectado

Los pedidos mostraban una diferencia de tres horas
entre PostgreSQL y el frontend.

### Solucion implementada

- Migracion de siete columnas a TIMESTAMPTZ.
- Eliminacion de conversiones incorrectas en los modelos.
- Presentacion de fechas en horario argentino.
- Respaldo preventivo de la base local.
- Conservacion de los pedidos existentes.

### Evidencia QA local

| Pedido | UTC | Argentina |
|---|---|---|
| 1 | 20:04:47 | 17:04:47 |
| 2 | 20:47:32 | 17:47:32 |
| 3 | 21:00:17 | 18:00:17 |

Se verificaron los tres pedidos en PostgreSQL.
La confirmacion del pedido 3 mostro la hora correcta.

### Instalaciones nuevas

Utilizar el esquema actualizado:
backend/src/config/schema.sql

### Bases existentes

Migracion disponible en:
backend/src/config/migrations/001_timestamps_timestamptz.sql

Antes de ejecutarla:

- Realizar un respaldo.
- Detener las escrituras de la aplicacion.
- Verificar la zona horaria historica de los datos.
- Ejecutar dentro de una transaccion.
- Configurar novamarket.zona_historica.
- Verificar los datos antes de confirmar la transaccion.

La zona historica de QA local fue
America/Argentina/Buenos_Aires.

La migracion no debe ejecutarse dos veces.

### Alcance

Validado en PostgreSQL local.
Neon no fue modificado.
La migracion remota requiere una revision previa.
Queda pendiente la regresion horaria especifica de invitado.
No se realizaron cobros reales.
