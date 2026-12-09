-- NovaMarket 2602
-- Migracion preliminar de metadatos del catalogo.
-- BORRADOR: no ejecutar hasta su validacion.
-- No modifica codigos, precios, stock ni pedidos.

BEGIN;

ALTER TABLE products
ADD COLUMN IF NOT EXISTS catalog_version
VARCHAR(30) NOT NULL DEFAULT 'legacy';

ALTER TABLE products
ADD COLUMN IF NOT EXISTS usage_context
VARCHAR(20);

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'chk_products_usage_context'
        AND conrelid = 'products'::regclass
    ) THEN
        ALTER TABLE products
        ADD CONSTRAINT chk_products_usage_context
        CHECK (
            usage_context IS NULL
            OR usage_context IN (
                'OFFICE',
                'ESTUDIO',
                'GAMING'
            )
        );
    END IF;
END;
$$;

COMMIT;
