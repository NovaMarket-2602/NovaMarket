import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useCart } from "../context/useCart";
import { crearPedidoAutenticado } from "../services/checkoutService";
import { registrarEvento, registrarCompra } from "../services/trackingService";
import "./ExperienciaCompra.css";

const moneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

function CheckoutAutenticado() {
  const { usuario, token } = useAuth();

  const {
    carrito,
    total,
    cargando,
    procesando: carritoProcesando,
    errorCarga,
    recargarCarrito,
  } = useCart();

  const navigate = useNavigate();

  const [procesando, setProcesando] = useState(false);
  const [paso, setPaso] = useState(1);

  function cambiarPaso(numero) {
    setPaso(numero);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  const [error, setError] = useState("");
  const [requiereRevision, setRequiereRevision] = useState(false);

  const bloqueo = useRef(false);
  const eventoRegistrado = useRef(false);

  useEffect(() => {
    if (
      eventoRegistrado.current ||
      cargando ||
      errorCarga ||
      carrito.length === 0
    ) return;

    eventoRegistrado.current = true;

    registrarEvento("begin_checkout", {
      value: Number(total),
      currency: "ARS",
      items: carrito.map((producto) => ({
        item_id: producto.codigo || String(producto.id),
        catalog_version: producto.versionCatalogo ?? "legacy",
        item_name: producto.nombre,
        price: Number(producto.precio),
        quantity: Number(producto.cantidad),
      })),
    });
  }, [carrito, total, cargando, errorCarga]);

  const stockInsuficiente = carrito.some(
    (producto) =>
      producto.cantidad > producto.stock ||
      producto.cantidad < 1
  );

  async function confirmarPedido() {
    if (
      bloqueo.current ||
      cargando ||
      carritoProcesando ||
      errorCarga ||
      requiereRevision ||
      carrito.length === 0 ||
      stockInsuficiente
    ) return;

    bloqueo.current = true;
    setProcesando(true);
    setError("");

    try {
      const pedido = await crearPedidoAutenticado(token);

      registrarCompra(pedido, carrito);

      recargarCarrito();

      navigate("/confirmacion", {
        state: { pedido },
        replace: true,
      });

    } catch (error) {
      setError(
        error.message || "No pudimos confirmar tu pedido. Revisá su estado antes de volver a intentarlo."
      );

      setRequiereRevision(true);
      recargarCarrito();

    } finally {
      bloqueo.current = false;
      setProcesando(false);
    }
  }

  return (
    <section className="checkout checkout-autenticado">
      <h1>Finalizar mi compra</h1>

      <p>Esta compra es simulada. No se realizará ningún cobro real.</p>

      <ol className="checkout-pasos" aria-label="Pasos de compra">
        {["Revisión", "Datos", "Confirmación"].map((nombre, indice) => (
          <li
            key={nombre}
            className={paso >= indice + 1 ? "activo" : ""}
            aria-current={paso === indice + 1 ? "step" : undefined}
          >
            <span>{indice + 1}</span>
            <strong>{nombre}</strong>
          </li>
        ))}
      </ol>

      {cargando && (
        <p role="status">Consultando tu carrito...</p>
      )}

      {errorCarga && (
        <div>
          <p className="mensaje-error" role="alert">
            {errorCarga}
          </p>

          <button type="button" onClick={recargarCarrito}>
            Reintentar conexión
          </button>
        </div>
      )}

      {!cargando && !errorCarga && (
        <>
          {carrito.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            <>
              <div hidden={paso !== 1}>
              <h2>Resumen del pedido</h2>

              {carrito.map((producto) => (
                <article className="checkout-producto" key={producto.id}>
                  <p>{producto.nombre}</p>
                  <p>Cantidad: {producto.cantidad}</p>
                  <p>
                    Subtotal: {moneda.format(
                      producto.precio * producto.cantidad
                    )}
                  </p>
                </article>
              ))}

              <h2 className="checkout-total">Total estimado: {moneda.format(total)}</h2>

              <p>
                Verificaremos los precios y la disponibilidad de los productos antes de confirmar tu pedido.
              </p>

              {stockInsuficiente && (
                <p className="mensaje-error" role="alert">
                  Revisá las cantidades disponibles.
                </p>
              )}

              <div className="checkout-acciones">
                <Link to="/carrito">Editar carrito</Link>
                <button
                  type="button"
                  disabled={stockInsuficiente || carritoProcesando || requiereRevision}
                  onClick={() => cambiarPaso(2)}
                >
                  Continuar
                </button>
              </div>
              </div>

              {paso === 2 && (
                <div className="checkout-cuenta">
                  <h2>Datos de tu cuenta</h2>
                  <p><strong>Cliente:</strong> {usuario.nombre}</p>
                  <p><strong>Correo:</strong> {usuario.email}</p>

                  <div className="checkout-acciones">
                    <button
                      type="button"
                      className="checkout-secundario"
                      onClick={() => cambiarPaso(1)}
                    >
                      Volver
                    </button>
                    <button
                      type="button"
                      disabled={stockInsuficiente || carritoProcesando || requiereRevision}
                      onClick={() => cambiarPaso(3)}
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              <div hidden={paso !== 3}>
              <h2>Confirmar pedido</h2>
              <p><strong>Total: {moneda.format(total)}</strong></p>
              <p>No se realizará ningún cobro real.</p>

              <button
                type="button"
                className="checkout-confirmar"
                onClick={confirmarPedido}
                disabled={
                  procesando ||
                  carritoProcesando ||
                  requiereRevision ||
                  stockInsuficiente
                }
                aria-busy={procesando}
              >
                {procesando
                  ? "Procesando pedido..."
                  : "Confirmar pedido simulado"}
              </button>

              {!procesando && !requiereRevision && (
                <button
                  type="button"
                  className="checkout-secundario"
                  onClick={() => cambiarPaso(2)}
                >
                  Volver
                </button>
              )}
              </div>
            </>
          )}
        </>
      )}

      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      {requiereRevision && (
        <p role="alert">
          Verificá si el pedido fue registrado antes de
          intentar otra compra.
        </p>
      )}

      {!procesando && (
        <Link className="checkout-volver" to="/carrito">Volver al carrito</Link>
      )}
    </section>
  );
}

export default CheckoutAutenticado;
