export function estadoStock(producto) {
  if (producto.catalog_archived || !producto.is_active) {
    return "No aplica";
  }

  if (producto.min_stock == null || producto.max_stock == null) {
    return "⚪ Sin configurar";
  }

  const stock = Number(producto.stock);
  const minimo = Number(producto.min_stock);
  const maximo = Number(producto.max_stock);

  if (
    ![stock, minimo, maximo].every(Number.isInteger) ||
    stock < 0 || minimo < 0 || maximo <= 0 ||
    minimo > maximo
  ) {
    return "⚪ Sin configurar";
  }

  if (stock < minimo) return "🔴 Crítico";
  if (stock * 5 <= minimo * 6) return "🟡 Precaución";

  return "🟢 Suficiente";
}
