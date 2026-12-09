import { datosImagenProducto } from "../utils/imagenesProductos";

export function adaptarProducto(producto, categorias = []) {
    const categoriaEncontrada = categorias.find(
        (categoria) =>
        Number(categoria.id) === Number(producto.category_id)
    );

    const nombreCategoria =
        producto.category_name ||
        (categoriaEncontrada && categoriaEncontrada.name) ||
        "Sin categoría";

    return {
        id: producto.id,
        nombre: producto.name,
        descripcion: producto.description || "",
        categoria: nombreCategoria,
        categoriaId: producto.category_id,
        precio: Number(producto.price),
        precioRegular:
            producto.regular_price != null &&
            producto.regular_price !== "" &&
            Number.isFinite(Number(producto.regular_price)) &&
            Number(producto.regular_price) >= Number(producto.price)
                ? Number(producto.regular_price)
                : null,
        stock: Number(producto.stock),
        codigo: producto.code || undefined,
        versionCatalogo: producto.catalog_version ?? "legacy",
        ...datosImagenProducto(
            producto.code,
            producto.image_url,
            producto.catalog_version ?? "legacy"
        ),
        color: producto.color || "",
        marca: producto.brand || "",
        uso: producto.usage_context ?? null,
    };
}

export function adaptarProductos(productos, categorias = []) {
    return productos.map((producto) =>
        adaptarProducto(producto, categorias)
    );
}