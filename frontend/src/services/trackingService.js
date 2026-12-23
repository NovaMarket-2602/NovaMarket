const TRACKING_QA =
    import.meta.env.DEV ||
    import.meta.env.VITE_TRACKING_QA === "true";

export function registrarEvento(nombre, parametros = {}) {
    const evento = {
        ...parametros,
        event: nombre,
    };

    // Seguimiento local para Data QA.
    // No se envían datos a servicios externos.
    if (TRACKING_QA) {
        console.info("[NovaMarket Tracking QA]", evento);
    }
}

const comprasRegistradas = new Set();

export function registrarCompra(pedido, carrito = []) {
    if (
        !TRACKING_QA ||
        !pedido?.id ||
        pedido.replayed === true ||
        ["cancelled", "canceled", "cancelado"].includes(
            String(pedido.status).toLowerCase()
        ) ||
        !Array.isArray(pedido.items) ||
        pedido.items.length === 0
    ) return false;

    const transaction_id = String(pedido.id);

    const clave = (pedido.origen ?? "demo") + ":" + transaction_id;

    if (comprasRegistradas.has(clave)) return false;

    const productos = new Map(
        carrito.map(producto => [
            String(producto.id),
            producto
        ])
    );

    const items = pedido.items.map(item => {
        const producto = productos.get(String(item.product_id));

        return {
            item_id: String(
                item.codigo ||
                producto?.codigo ||
                item.product_id
            ),
            catalog_version:
                producto?.versionCatalogo ?? "desconocida",
            item_name: item.nombre,
            price: Number(item.precio_unitario),
            quantity: Number(item.cantidad),
        };
    });

    const value = Number(pedido.total);

    if (
        !Number.isFinite(value) ||
        value < 0 ||
        items.some(item =>
            !Number.isFinite(item.price) ||
            item.price < 0 ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        )
    ) return false;

    registrarEvento("purchase", {
        transaction_id,
        currency: pedido.currency || "ARS",
        value,
        items,
    });

    comprasRegistradas.add(clave);

    return true;
}
