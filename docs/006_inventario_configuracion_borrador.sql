-- NovaMarket 2602
-- BORRADOR: NO EJECUTAR.
-- Configuracion de inventario pendiente de aprobacion.
-- No modifica el stock existente.

BEGIN;

SET LOCAL lock_timeout = '5s';

ALTER TABLE products
ADD COLUMN min_stock INTEGER;

ALTER TABLE products
ADD COLUMN max_stock INTEGER;

ALTER TABLE products
ADD CONSTRAINT chk_products_stock_config
CHECK (
    (
        min_stock IS NULL
        AND max_stock IS NULL
    )
    OR
    (
        min_stock IS NOT NULL
        AND max_stock IS NOT NULL
        AND min_stock >= 0
        AND max_stock > 0
        AND min_stock <= max_stock
    )
);

-- No asignar limites automaticamente.
-- No implementar reglas de colores.
-- Ensayo sin persistencia.

ROLLBACK;
