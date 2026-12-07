-- Ejecutar dentro de una transaccion.

-- Configurar previamente novamarket.zona_historica.

-- Verificar la zona original de los datos antes de migrar.



DO $$

BEGIN

  PERFORM NOW() AT TIME ZONE current_setting('novamarket.zona_historica');

  IF (SELECT COUNT(*) FROM information_schema.columns

      WHERE table_schema = 'public'

      AND data_type = 'timestamp without time zone'

      AND (table_name, column_name) IN (

        ('categories', 'created_at'),
        ('users', 'created_at'),
        ('carts', 'created_at'),
        ('carts', 'updated_at'),
        ('products', 'created_at'),
        ('products', 'updated_at'),
        ('orders', 'created_at')

      )) <> 7 THEN

    RAISE EXCEPTION 'Revisar tipos originales de fechas';

  END IF;

END;

$$;



ALTER TABLE public.categories
  ALTER COLUMN created_at TYPE TIMESTAMPTZ
  USING created_at AT TIME ZONE current_setting('novamarket.zona_historica');

ALTER TABLE public.users
  ALTER COLUMN created_at TYPE TIMESTAMPTZ
  USING created_at AT TIME ZONE current_setting('novamarket.zona_historica');

ALTER TABLE public.carts
  ALTER COLUMN created_at TYPE TIMESTAMPTZ
  USING created_at AT TIME ZONE current_setting('novamarket.zona_historica'),
  ALTER COLUMN updated_at TYPE TIMESTAMPTZ
  USING updated_at AT TIME ZONE current_setting('novamarket.zona_historica');

ALTER TABLE public.products
  ALTER COLUMN created_at TYPE TIMESTAMPTZ
  USING created_at AT TIME ZONE current_setting('novamarket.zona_historica'),
  ALTER COLUMN updated_at TYPE TIMESTAMPTZ
  USING updated_at AT TIME ZONE current_setting('novamarket.zona_historica');

ALTER TABLE public.orders
  ALTER COLUMN created_at TYPE TIMESTAMPTZ
  USING created_at AT TIME ZONE current_setting('novamarket.zona_historica');
