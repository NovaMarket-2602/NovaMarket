-- NovaMarket 2602
-- BORRADOR: NO EJECUTAR.
-- Requiere la migracion 002.
-- Requiere adaptar schema.sql, seed y administracion.
-- No modifica registros ni pedidos.

BEGIN;

LOCK TABLE products IN ACCESS EXCLUSIVE MODE;

-- Un codigo por version del catalogo.
CREATE UNIQUE INDEX idx_products_version_code
ON products (catalog_version, code);

-- Un codigo comercial entre productos activos.
CREATE UNIQUE INDEX idx_products_active_code
ON products (code)
WHERE is_active IS TRUE;

-- Retirar el indice anterior solamente despues
-- de crear correctamente los nuevos indices.
DROP INDEX idx_products_code;

-- Validacion de las restricciones propuestas.
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'products'
ORDER BY indexname;

-- Borrador de ensayo: no persistir cambios.
ROLLBACK;
