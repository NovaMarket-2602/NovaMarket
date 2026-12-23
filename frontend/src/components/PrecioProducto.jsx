function formatearPrecio(valor) {
  return Number(valor).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
  });
}

function PrecioProducto({ producto, className }) {
  const precio = Number(producto.precio);
  const regular = Number(producto.precioRegular);

  const tieneDescuento =
    producto.precioRegular != null &&
    producto.precioRegular !== "" &&
    Number.isFinite(precio) &&
    Number.isFinite(regular) &&
    precio >= 0 &&
    regular > precio;

  return (
    <p className={className}>
      {tieneDescuento && (
        <span
          style={{
            display: "block",
            fontSize: "0.75em",
            fontWeight: "normal",
          }}
        >
          Antes: <del>{formatearPrecio(regular)}</del>
        </span>
      )}

      <strong>{formatearPrecio(precio)}</strong>
    </p>
  );
}

export default PrecioProducto;
