# NovaMarket 2602 - Ampliacion del catalogo

Fecha: 09/12/2026
Estado: propuesta pendiente de validacion.

## Diagnostico

- Catalogo anterior: 20 productos.
- Catalogo candidato: 27 productos.
- Codigos comerciales compartidos: 18.
- Codigos nuevos: 9.
- Codigos retirados: 2.
- Categorias del CSV: 5.

## Estrategia propuesta

- Conservar los registros historicos.
- Mantener los identificadores internos.
- Versionar los catalogos.
- Adaptar la restriccion de codigos unicos.
- Desactivar los productos anteriores.
- Incorporar los nuevos con IDs independientes.
- Conservar los precios historicos de pedidos.
- No inventar descuentos.
- Revisar la clasificacion por uso.

## Frontend

- Actualizar el catalogo de demostracion.
- Separar imagenes por version del catalogo.
- Adaptar filtros y categorias.
- Incorporar la clasificacion por uso.
- Revisar el carrito persistido.
- Adaptar el formulario administrativo.

## Backend

- Incorporar metadatos del catalogo.
- Adaptar modelo, controlador y validaciones.
- Actualizar el seed sin duplicar productos.
- Revisar carritos activos y productos retirados.
- Preservar las relaciones de pedidos anteriores.

## Data Analytics

- Diferenciar productos entre versiones.
- Revisar item_id y codigo comercial.
- Validar los eventos del catalogo.
- Confirmar reglas de stock minimo y maximo.

## QA

- Realizar respaldo de PostgreSQL local.
- Verificar los 27 productos activos.
- Verificar la integridad de pedidos historicos.
- Probar carrito y checkout.
- Probar administracion y filtros.
- Ejecutar lint y build.

## Restricciones

No ejecutar migraciones hasta su validacion.
No eliminar registros historicos.
No modificar Neon.
No publicar en produccion sin aprobacion.
