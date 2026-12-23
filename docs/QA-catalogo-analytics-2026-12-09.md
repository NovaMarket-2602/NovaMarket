# QA - Catalogo ampliado y Analytics

Fecha: 09/12/2026
Proyecto: NovaMarket 2602
Rama: feature/catalogo-ampliado-27

## Entorno

- Frontend React + Vite.
- Modo demostracion local.
- API deshabilitada.
- Sin conexiones a Neon.
- Sin compras reales.

## Validaciones tecnicas

- ESLint: correcto.
- Build: correcto, 81 modulos.
- Pruebas simuladas de Backend: 33 superadas.
- Pruebas de resolucion de imagenes: 6 superadas.

## Pruebas manuales de Analytics

| Prueba | Resultado |
|---|---|
| view_item - catalogo ampliado | OK |
| add_to_cart | OK |
| view_cart | OK |
| begin_checkout | OK |
| remove_from_cart | OK |
| view_item - catalogo anterior | OK |

## Diferenciacion de productos

Se conserva el identificador comercial item_id.

Se incorpora el atributo catalog_version
como propuesta tecnica pendiente de aprobacion.

Producto anterior:
- item_id: P_03
- catalog_version: legacy
- Producto: Parlante Noga
- Precio: 33150 ARS

Producto ampliado:
- item_id: P_03
- catalog_version: ampliado-27
- Producto: Teclado Mecanico RGB
- Precio: 65000 ARS

## Validacion de importes

- Carrito inicial: 565000 ARS.
- Inicio del checkout: 315000 ARS.
- Carrito luego de eliminar monitor: 65000 ARS.

## Observaciones

- Se conserva la imagen del producto anterior.
- El producto nuevo muestra un marcador sin imagen.
- Los eventos se registran solamente en consola.
- Se observo un runtime.lastError de origen no confirmado.
- El error no impidio las pruebas manuales.

## Pendientes

- Aprobacion del atributo catalog_version.
- Validacion del carrito autenticado con PostgreSQL.
- Reglas definitivas del semaforo de stock.
- Imagenes y banners definitivos.
- Ensayo de migracion en base aislada.
- QA integral antes del despliegue.

No se ejecutaron migraciones ni se modifico Neon.
