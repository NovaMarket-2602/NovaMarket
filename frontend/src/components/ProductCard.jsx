import PrecioProducto from "./PrecioProducto";

import { Link } from "react-router-dom";

function ProductCard({ producto, onAgregarCarrito, bloqueado = false }) {
  const disponible = Number(producto.stock) > 0;



  return (
    <article className="product-card">
      <div className="product-card__imagen" style={{ position: "relative" }}>
        {producto.imagen ? (
          <>
            <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
          />
            {producto.imagenIlustrativa &&
              producto.versionCatalogo === "ampliado-27" && (
                <small style={{
                  position: "absolute",
                  bottom: "8px",
                  left: "8px",
                  background: "#ffffff",
                  color: "#334155",
                  padding: "4px 8px",
                  borderRadius: "4px"
                }}>
                  Imagen ilustrativa
                </small>
              )}
          </>
        ) : (
          <div className="product-card__sin-imagen">
            <span aria-hidden="true">▣</span>
            <span>Imagen próximamente</span>
          </div>
        )}
      </div>

      <div className="product-card__informacion">
        <h2>{producto.nombre}</h2>

        {producto.descripcion && (
          <p>{producto.descripcion}</p>
        )}

        <PrecioProducto
          producto={producto}
          className="product-card-precio"
        />

        <p
          className={
            disponible
              ? "producto-disponible"
              : "producto-sin-stock"
          }
        >
          {disponible ? "Disponible" : "Sin stock"}
        </p>
      </div>

      <div className="product-card-actions">
        <Link
          to={`/productos/${producto.id}`}
          className="ver-detalle"
        >
          Ver detalles
        </Link>

        <button
          type="button"
          disabled={!disponible || bloqueado}
          onClick={() => onAgregarCarrito?.(producto)}
          aria-label={`Agregar ${producto.nombre} al carrito`}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
