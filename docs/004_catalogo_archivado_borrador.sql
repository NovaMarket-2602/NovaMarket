-- NovaMarket 2602
-- BORRADOR: NO EJECUTAR.
-- Proteccion de productos historicos.

BEGIN;

ALTER TABLE products
ADD COLUMN catalog_archived BOOLEAN
NOT NULL DEFAULT false;

ALTER TABLE products
ADD CONSTRAINT chk_products_archived_inactive
CHECK (
    NOT catalog_archived
    OR is_active IS FALSE
);

-- Durante la migracion definitiva:
-- Archivar exclusivamente los productos
-- anteriores previamente identificados.
-- Conservar sus IDs y sus datos comerciales.
-- Permitir devoluciones de stock.

ROLLBACK;
