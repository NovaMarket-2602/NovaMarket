-- NovaMarket 2602
-- BORRADOR DE ENSAYO: NO EJECUTAR.
-- Solo para una copia aislada de PostgreSQL.
-- Requiere aprobacion y respaldo previo.
-- Consolida los borradores 002, 003 y 004.
-- No ejecutar los borradores anteriores por separado.

BEGIN;

SET LOCAL lock_timeout = '5s';
SET LOCAL standard_conforming_strings = on;

LOCK TABLE products IN ACCESS EXCLUSIVE MODE;
LOCK TABLE categories IN SHARE ROW EXCLUSIVE MODE;

CREATE TEMP TABLE nm_codigos_anteriores
ON COMMIT DROP AS
SELECT value AS code
FROM jsonb_array_elements_text(
    '["C_01","P_01","C_02","P_02","P_03","P_04","P_05","M_01","C_03","A_01","P_06","P_07","P_08","P_09","M_02","M_03","M_04","M_05","E_01","E_02"]'::jsonb
);

CREATE TEMP TABLE nm_candidato
ON COMMIT DROP AS
SELECT *
FROM jsonb_to_recordset(
    '[{"code":"C_01","name":"Monitor Gamer 24\" 144Hz","category_name":"Computación","uso":"GAMING","brand":"LG","price":250000,"stock":15,"color":"Negro","regular_price":null,"image_url":null},{"code":"C_02","name":"Monitor Oficina 27\"","category_name":"Computación","uso":"OFFICE","brand":"Samsung","price":320000,"stock":10,"color":"Negro","regular_price":null,"image_url":null},{"code":"C_03","name":"Gabinete ATX con Vidrio","category_name":"Computación","uso":"GAMING","brand":"Corsair","price":85000,"stock":20,"color":"Negro","regular_price":null,"image_url":null},{"code":"C_04","name":"Kit Coolers RGB 120mm","category_name":"Computación","uso":"GAMING","brand":"Aerocool","price":35000,"stock":30,"color":"Multicolor","regular_price":null,"image_url":null},{"code":"C_05","name":"Monitor UltraWide 29\"","category_name":"Computación","uso":"ESTUDIO","brand":"Samsung","price":380000,"stock":8,"color":"Plata","regular_price":null,"image_url":null},{"code":"P_01","name":"Mouse Inalámbrico Ergonómico","category_name":"Periféricos","uso":"OFFICE","brand":"Logitech","price":28000,"stock":50,"color":"Grafito","regular_price":null,"image_url":null},{"code":"P_02","name":"Mouse Gamer 16000 DPI","category_name":"Periféricos","uso":"GAMING","brand":"Razer","price":45000,"stock":25,"color":"Negro","regular_price":null,"image_url":null},{"code":"P_03","name":"Teclado Mecánico RGB","category_name":"Periféricos","uso":"GAMING","brand":"Redragon","price":65000,"stock":18,"color":"Negro","regular_price":null,"image_url":null},{"code":"P_04","name":"Teclado Membrana Inalámbrico","category_name":"Periféricos","uso":"ESTUDIO","brand":"Genius","price":25000,"stock":40,"color":"Blanco","regular_price":null,"image_url":null},{"code":"P_05","name":"Auriculares con Micrófono","category_name":"Periféricos","uso":"OFFICE","brand":"HyperX","price":70000,"stock":22,"color":"Negro","regular_price":null,"image_url":null},{"code":"P_06","name":"Webcam Full HD 1080p","category_name":"Periféricos","uso":"ESTUDIO","brand":"Logitech","price":55000,"stock":15,"color":"Negro","regular_price":null,"image_url":null},{"code":"P_07","name":"Parlantes Bluetooth 2.1","category_name":"Periféricos","uso":"OFFICE","brand":"Edifier","price":80000,"stock":12,"color":"Madera","regular_price":null,"image_url":null},{"code":"P_08","name":"Joystick Inalámbrico","category_name":"Periféricos","uso":"GAMING","brand":"Xbox","price":95000,"stock":10,"color":"Blanco","regular_price":null,"image_url":null},{"code":"P_09","name":"Mouse Pad XL Gamer","category_name":"Periféricos","uso":"GAMING","brand":"SteelSeries","price":18000,"stock":35,"color":"Negro/Rojo","regular_price":null,"image_url":null},{"code":"M_01","name":"Silla Ergonómica Oficina","category_name":"Muebles","uso":"OFFICE","brand":"Erasmo","price":280000,"stock":10,"color":"Negro","regular_price":null,"image_url":null},{"code":"M_02","name":"Silla Gamer Disegno","category_name":"Muebles","uso":"GAMING","brand":"Disegno","price":250000,"stock":12,"color":"Rojo","regular_price":null,"image_url":null},{"code":"M_03","name":"Escritorio Esquinero 1.5m","category_name":"Muebles","uso":"ESTUDIO","brand":"Maderas S.A.","price":190000,"stock":5,"color":"Nogal","regular_price":null,"image_url":null},{"code":"M_04","name":"Soporte Elevador Notebook","category_name":"Muebles","uso":"OFFICE","brand":"Baseus","price":30000,"stock":25,"color":"Plata","regular_price":null,"image_url":null},{"code":"M_05","name":"Escritorio Simple 1.2m","category_name":"Muebles","uso":"ESTUDIO","brand":"Maderas S.A.","price":150000,"stock":8,"color":"Blanco","regular_price":null,"image_url":null},{"code":"A_01","name":"Pendrive 64GB USB 3.0","category_name":"Almacenamiento externo","uso":"ESTUDIO","brand":"Kingston","price":12000,"stock":100,"color":"Azul","regular_price":null,"image_url":null},{"code":"A_02","name":"Disco Externo SSD 1TB","category_name":"Almacenamiento externo","uso":"OFFICE","brand":"SanDisk","price":120000,"stock":20,"color":"Gris","regular_price":null,"image_url":null},{"code":"A_03","name":"Tarjeta Micro SD 128GB","category_name":"Almacenamiento externo","uso":"ESTUDIO","brand":"Samsung","price":22000,"stock":60,"color":"Negro","regular_price":null,"image_url":null},{"code":"A_04","name":"Disco Externo HDD 2TB","category_name":"Almacenamiento externo","uso":"OFFICE","brand":"Western Digital","price":95000,"stock":15,"color":"Negro","regular_price":null,"image_url":null},{"code":"Ac_01","name":"Mouse Pad Básico","category_name":"Accesorios","uso":"OFFICE","brand":"Genius","price":8000,"stock":80,"color":"Azul","regular_price":null,"image_url":null},{"code":"Ac_02","name":"Hub USB 4 Puertos","category_name":"Accesorios","uso":"OFFICE","brand":"Baseus","price":20000,"stock":30,"color":"Gris","regular_price":null,"image_url":null},{"code":"Ac_03","name":"Organizador de Cables","category_name":"Accesorios","uso":"ESTUDIO","brand":"Genérico","price":5000,"stock":100,"color":"Negro","regular_price":null,"image_url":null},{"code":"Ac_04","name":"Soporte para Auriculares","category_name":"Accesorios","uso":"GAMING","brand":"Redragon","price":15000,"stock":40,"color":"Negro","regular_price":null,"image_url":null}]'::jsonb
) AS p(
    code varchar(30),
    name varchar(200),
    category_name varchar(100),
    uso varchar(20),
    brand varchar(100),
    price numeric(10,2),
    stock integer,
    color varchar(50)
);

-- Validar el catalogo anterior.

DO $$
BEGIN
    IF (SELECT COUNT(*) FROM products) <> 20
       OR EXISTS (
           SELECT 1 FROM products p
           WHERE NOT EXISTS (
               SELECT 1
               FROM nm_codigos_anteriores a
               WHERE a.code = p.code
           )
       )
       OR EXISTS (
           SELECT 1 FROM nm_codigos_anteriores a
           WHERE NOT EXISTS (
               SELECT 1 FROM products p
               WHERE p.code = a.code
           )
       )
    THEN
        RAISE EXCEPTION 'Catalogo anterior inesperado';
    END IF;

    IF EXISTS (
        SELECT n.category_name
        FROM (
            SELECT DISTINCT category_name
            FROM nm_candidato
        ) n
        LEFT JOIN categories c
            ON c.name = n.category_name
        GROUP BY n.category_name
        HAVING COUNT(c.id) <> 1
    ) THEN
        RAISE EXCEPTION 'Categorias faltantes o duplicadas';
    END IF;
END;
$$;

CREATE TEMP TABLE nm_historico
ON COMMIT DROP AS
SELECT id, code, name, price, regular_price, stock
FROM products;

-- Incorporar metadatos.

ALTER TABLE products
ADD COLUMN catalog_version varchar(30)
NOT NULL DEFAULT 'legacy';

ALTER TABLE products
ADD COLUMN usage_context varchar(20);

ALTER TABLE products
ADD COLUMN catalog_archived boolean
NOT NULL DEFAULT false;

ALTER TABLE products
ADD CONSTRAINT chk_products_usage_context
CHECK (
    usage_context IS NULL
    OR usage_context IN ('OFFICE', 'ESTUDIO', 'GAMING')
);

ALTER TABLE products
ADD CONSTRAINT chk_products_archived_inactive
CHECK (
    NOT catalog_archived OR is_active IS FALSE
);

-- Crear los nuevos indices.

CREATE UNIQUE INDEX idx_products_version_code
ON products (catalog_version, code);

CREATE UNIQUE INDEX idx_products_active_code
ON products (code)
WHERE is_active IS TRUE;

DROP INDEX idx_products_code;

-- Archivar los registros anteriores.

UPDATE products
SET catalog_archived = true,
    is_active = false,
    updated_at = CURRENT_TIMESTAMP
WHERE catalog_version = 'legacy';

-- Incorporar los nuevos productos.

INSERT INTO products (
    code, name, category_id, price,
    stock, color, brand, regular_price,
    image_url, catalog_version, usage_context,
    catalog_archived, is_active
)
SELECT
    n.code, n.name, c.id, n.price,
    n.stock, n.color, n.brand, NULL,
    NULL, 'ampliado-27', n.uso,
    false, true
FROM nm_candidato n
JOIN categories c ON c.name = n.category_name
ORDER BY n.code;

-- Version predeterminada para futuras altas.

ALTER TABLE products
ALTER COLUMN catalog_version
SET DEFAULT 'ampliado-27';

-- Validaciones finales.

DO $$
BEGIN
    IF (SELECT COUNT(*) FROM products) <> 47 THEN
        RAISE EXCEPTION 'Cantidad total incorrecta';
    END IF;

    IF (
        SELECT COUNT(*) FROM products
        WHERE catalog_version = 'ampliado-27'
          AND is_active IS TRUE
    ) <> 27 THEN
        RAISE EXCEPTION 'Catalogo ampliado incompleto';
    END IF;

    IF (
        SELECT COUNT(*) FROM products
        WHERE catalog_version = 'legacy'
          AND catalog_archived IS TRUE
          AND is_active IS FALSE
    ) <> 20 THEN
        RAISE EXCEPTION 'Historico incompleto';
    END IF;

    IF EXISTS (
        SELECT id, code, name, price, regular_price, stock
        FROM nm_historico
        EXCEPT
        SELECT id, code, name, price, regular_price, stock
        FROM products
    ) THEN
        RAISE EXCEPTION 'Datos historicos modificados';
    END IF;
END;
$$;

SELECT
    catalog_version,
    catalog_archived,
    is_active,
    COUNT(*) AS cantidad
FROM products
GROUP BY catalog_version, catalog_archived, is_active;

-- ENSAYO: no persistir los cambios.
ROLLBACK;
