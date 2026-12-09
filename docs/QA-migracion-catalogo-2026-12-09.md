# QA - Ensayo real de migracion de catalogo

Fecha: 09/12/2026
Proyecto: NovaMarket 2602
Rama: feature/catalogo-ampliado-27

## Entorno

- PostgreSQL 18 local independiente.
- Puerto: 55435.
- Base: novamarket_catalogo_ensayo.
- Respaldo restaurado de QA original.
- Frontend y Backend detenidos.
- Neon no utilizado.

## Estado inicial

- Productos: 21.
- Categorias: 5.
- Pedidos: 5.
- Detalles de pedidos: 5.
- Carritos: 3.
- Detalles de carritos: 1.

Se identifico un producto adicional de pruebas:
QA-001, Producto QA 2602, ID 21.

No tiene pedidos ni carritos asociados.
Se conserva como historico exclusivamente en el ensayo.

## Procedimiento

Archivo local:
008_ensayo_integridad_qa.sql

- Validacion de identidad del servidor.
- Creacion de metadatos de catalogo.
- Creacion de indices versionados.
- Archivado de productos anteriores.
- Incorporacion de 27 productos nuevos.
- Comparacion de datos historicos.
- Comparacion integra de cinco tablas relacionadas.
- ROLLBACK final.

## Resultados reales

- Productos historicos archivados: 21.
- Productos nuevos activos: 27.
- Total durante el ensayo: 48.
- Integridad de categorias: OK.
- Integridad de pedidos: OK.
- Integridad de carritos: OK.
- Validaciones finales: OK.

## Verificacion posterior

- ROLLBACK: ejecutado correctamente.
- Productos despues del rollback: 21.
- Columnas nuevas persistidas: 0.

RESULTADO: ENSAYO TRANSACCIONAL SUPERADO.

## Observaciones

Las secuencias de identificadores pueden avanzar
aunque se ejecute ROLLBACK.

El tratamiento de QA-001 corresponde exclusivamente
al entorno local de ensayo.

## Pendientes

- Aprobacion del catalogo oficial.
- QA funcional con catalogo versionado persistente
  en una copia independiente.
- Validacion de carritos con productos archivados.
- Validacion de administracion y checkout.
- Aprobacion de reglas de inventario.
- Imagenes y banners definitivos.

No se modifico la base original ni Neon.
No se realizo despliegue.
