import compraExitosa from "../assets/ux/compra_exitosa.svg";
import { formatearFechaArgentina } from "../utils/fechas";

import { Link, useLocation } from "react-router-dom";
import "./ConfirmacionPedido.css";
import { useAuth } from "../context/useAuth";

function ConfirmacionPedido() {
  const location = useLocation();
  const { isAuthenticated, usuario } = useAuth();
  const puedeVerPedidos = Boolean(
    isAuthenticated && usuario && usuario.role !== "admin" && usuario.rol !== "admin"
  );
  const pedido = location.state && location.state.pedido;

  if (!pedido || !pedido.id) {
    return (
      <section className="confirmacion-page">
        <div className="confirmacion-card confirmacion-card--empty">
          <div className="confirmacion-icono">ℹ️</div>

          <h1>Confirmación de pedido</h1>

          <p className="confirmacion-descripcion">
            Todavía no hay ningún pedido confirmado para mostrar.
          </p>

          <div className="confirmacion-acciones">
            <Link
              to="/productos"
              className="confirmacion-boton"
            >
              Volver al catálogo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const conectadoBackend = pedido.origen === "backend";

  const estados = {
    pending: "Pendiente",
    completed: "Completado",
    cancelled: "Cancelado",
    CONFIRMADO: "Confirmado",
  };

  const estado = estados[pedido.status] || pedido.status;

  const formatearPrecio = (precio) =>
    Number(precio).toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
    });

  const fechaFormateada = pedido.fecha
    ? formatearFechaArgentina(pedido.fecha)
    : "No disponible";

  const cancelado = pedido.status === "cancelled";

  return (
    <section className="confirmacion-page">
      <div className="confirmacion-card">

        {cancelado ? (
          <div className="confirmacion-icono">ℹ️</div>
        ) : (
          <img
            src={compraExitosa}
            alt=""
            className="confirmacion-ilustracion"
          />
        )}

        <p className="confirmacion-badge">
          {conectadoBackend
            ? "Pedido registrado"
            : "Pedido simulado registrado"}
        </p>

        <h1>
          {cancelado
            ? "Pedido cancelado"
            : "¡Pedido confirmado!"}
        </h1>

        <p className="confirmacion-descripcion">
          {cancelado
            ? "Este pedido fue cancelado."
            : "Tu pedido se registró correctamente."}
          {" "}No se realizó ningún cobro real.
        </p>

        <div className="confirmacion-resumen">

          <div className="confirmacion-fila">
            <span className="confirmacion-etiqueta">
              Número de pedido
            </span>

            <span className="confirmacion-valor">
              {pedido.id}
            </span>
          </div>

          {pedido.tracking_code && (
            <div className="confirmacion-fila">
              <span className="confirmacion-etiqueta">
                Código de seguimiento
              </span>

              <span className="confirmacion-valor confirmacion-codigo">
                {pedido.tracking_code}
              </span>
            </div>
          )}

          <div className="confirmacion-fila">
            <span className="confirmacion-etiqueta">
              Fecha
            </span>

            <span className="confirmacion-valor">
              {fechaFormateada}
            </span>
          </div>

          <div className="confirmacion-fila">
            <span className="confirmacion-etiqueta">
              Estado
            </span>

            <span className="confirmacion-estado">
              {estado}
            </span>
          </div>

          <div className="confirmacion-fila confirmacion-fila--total">
            <span className="confirmacion-etiqueta">
              Total del pedido
            </span>

            <span className="confirmacion-total">
              {formatearPrecio(pedido.total)}
            </span>
          </div>
        </div>

        {Array.isArray(pedido.items) &&
          pedido.items.length > 0 && (
            <div className="confirmacion-productos">
              <h2>Resumen de productos</h2>

              <ul>
                {pedido.items.map((item) => (
                  <li key={item.codigo || item.product_id}>
                    <span>
                      {item.nombre} x {item.cantidad}
                    </span>

                    <strong>
                      {formatearPrecio(item.subtotal)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}

        <div className="confirmacion-nota">

          {conectadoBackend ? (
            <>
              <p>
                Conservá tu número de pedido como referencia.
                Esta compra simulada no incluye envíos ni cobros reales.
              </p>
            </>
          ) : (
            <>
              <p>
                Guardá tu código como referencia.
              </p>

              <p>
                Esta compra simulada no incluye envíos ni cobros reales. El pedido se guarda únicamente en este navegador.
              </p>
            </>
          )}

        </div>

        <div className="confirmacion-acciones">
          <Link
            to="/productos"
            className="confirmacion-boton"
          >
            Seguir comprando
          </Link>

          <Link
            to={puedeVerPedidos && conectadoBackend ? "/mis-pedidos" : "/carrito"}
            className="confirmacion-boton confirmacion-boton--secundario"
          >
            {puedeVerPedidos && conectadoBackend ? "Ver mis pedidos" : "Ir al carrito"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ConfirmacionPedido;
