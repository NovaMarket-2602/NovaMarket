import GaleriaProducto from "../components/GaleriaProducto";
import ProductCard from "../components/ProductCard";
import PrecioProducto from "../components/PrecioProducto";
import { actualizarSeo } from "../utils/seo";

import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { catalogoDemo as productosDemo } from "../data/catalogoDemo";
import { useCart } from "../context/useCart";

import {
  obtenerProductoPorId,
  obtenerProductos,
  obtenerCategorias,
} from "../services/productosService";

import { adaptarProducto, adaptarProductos } from "../services/productosAdapter";
import { registrarEvento } from "../services/trackingService";

const USAR_API = import.meta.env.VITE_USAR_API === "true";

function DetalleProducto() {
  const { id } = useParams();
  const {
    agregarProducto,
    carrito,
    cargando: carritoCargando,
    procesando: carritoProcesando,
    errorCarga,
  } = useCart();

  const carritoOcupado = Boolean(
    carritoCargando || carritoProcesando || errorCarga
  );

  const eventosRegistrados = useRef(new Set());

  const [seleccionCantidad, setSeleccionCantidad] = useState({
    id: null,
    valor: 1,
  });

  const [avisoCompra, setAvisoCompra] = useState({
    id: null,
    mensaje: "",
  });

  const [estadoApi, setEstadoApi] = useState({
    id: null,
    producto: null,
    error: "",
  });

  // Obtener el producto desde la API cuando esté habilitada.
  useEffect(() => {
    if (!USAR_API) return;

    let activo = true;

    async function cargarDetalle() {
      try {
        const [respuestaProducto, categorias] =
          await Promise.all([
            obtenerProductoPorId(id),
            obtenerCategorias(),
          ]);

        if (!activo) return;

        const productoAdaptado = adaptarProducto(
          respuestaProducto,
          categorias
        );

        setEstadoApi({
          id,
          producto: productoAdaptado,
          error: "",
        });
      } catch (error) {
        if (activo) {
          setEstadoApi({
            id,
            producto: null,
            error: error.message,
          });
        }
      }
    }

    cargarDetalle();

    return () => {
      activo = false;
    };
  }, [id]);

  const productoDemo = productosDemo.find(
    (item) => String(item.id) === String(id)
  );

  const producto = USAR_API
    ? estadoApi.producto
    : productoDemo;

  const cargando = USAR_API && estadoApi.id !== id;
  const error = USAR_API ? estadoApi.error : "";

  const [estadoRelacionados, setEstadoRelacionados] = useState({
    id: null,
    items: [],
  });

  const categoriaId = producto?.categoriaId;
  const categoriaNombre = producto?.categoria;

  useEffect(() => {
    if (!USAR_API || cargando || error || !categoriaId) return;

    let activo = true;

    obtenerProductos({ categoryId: categoriaId })
      .then(respuesta => {
        if (!activo) return;

        const items = adaptarProductos(respuesta.items, [
          { id: categoriaId, name: categoriaNombre },
        ]);

        setEstadoRelacionados({ id, items });
      })
      .catch(() => {
        if (activo) {
          setEstadoRelacionados({ id, items: [] });
        }
      });

    return () => {
      activo = false;
    };
  }, [id, categoriaId, categoriaNombre, cargando, error]);

  // SEO dinámico del producto.
  useEffect(() => {
    if (cargando) {
      actualizarSeo({
        titulo: "Detalle del producto",
        descripcion: "Conocé los productos de NovaMarket.",
        indexar: true,
      });
      return;
    }

    if (error || !producto) {
      actualizarSeo({
        titulo: error
          ? "Error al cargar el producto"
          : "Producto no encontrado",
      });
      return;
    }

    actualizarSeo({
      titulo: producto.nombre,
      descripcion:
        producto.descripcion ||
        producto.nombre + " en el catálogo de NovaMarket.",
      indexar: true,
    });
  }, [producto, cargando, error]);

  // Tracking: registrar la visualización del producto.
  useEffect(() => {
    if (cargando || error || !producto) return;

    const clave = `${id}:${producto.codigo ?? producto.id}`;

    // Evita duplicados en el mismo montaje,
    // incluso con efectos repetidos en desarrollo.
    if (eventosRegistrados.current.has(clave)) return;

    eventosRegistrados.current.add(clave);

    registrarEvento("view_item", {
      item_id: producto.codigo ?? String(producto.id),
      catalog_version: producto.versionCatalogo ?? "legacy",
      item_name: producto.nombre,
      price: Number(producto.precio),
      item_category: producto.categoria ?? "",
      currency: "ARS",
    });
  }, [id, producto, cargando, error]);

  if (cargando) {
    return (
      <section className="detalle-producto">
        <p role="status">Cargando producto...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="detalle-producto">
        <h1>Error al cargar el producto</h1>
        <p role="alert">{error}</p>

        <Link to="/productos" className="volver-catalogo">
          ← Volver al catálogo
        </Link>
      </section>
    );
  }

  if (!producto) {
    return (
      <section className="detalle-producto">
        <h1>Producto no encontrado</h1>
        <p>El producto solicitado no está disponible.</p>

        <Link to="/productos" className="volver-catalogo">
          ← Volver al catálogo
        </Link>
      </section>
    );
  }

  const stock = Math.max(0, Math.floor(Number(producto.stock) || 0));
  const disponible = stock > 0;

  const relacionados = (
    USAR_API
      ? estadoRelacionados.id === id
        ? estadoRelacionados.items
        : []
      : productosDemo
  )
    .filter(item =>
      String(item.id) !== String(producto.id) &&
      item.categoria === producto.categoria &&
      Number(item.stock) > 0
    )
    .slice(0, 4);

  const cantidadEnCarrito = Number(
    carrito.find(item => String(item.id) === String(producto.id))
      ?.cantidad || 0
  );

  const maximo = Math.max(0, stock - cantidadEnCarrito);

  const cantidad = Math.min(
    maximo,
    seleccionCantidad.id === id ? seleccionCantidad.valor : 1
  );

  const formatoPrecio = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  });

  const especificaciones = [
    ["Código", producto.codigo],
    ["Marca", producto.marca],
    ["Color", producto.color],
    ["Categoría", producto.categoria],
    ["Uso", {
      OFFICE: "Trabajo",
      ESTUDIO: "Estudio",
      GAMING: "Gaming",
    }[producto.uso]],
  ].filter(([, valor]) => Boolean(valor));

  function cambiarCantidad(valor) {
    setSeleccionCantidad({
      id,
      valor: Math.max(1, Math.min(maximo, valor)),
    });
  }

  async function agregarAlCarrito() {
    if (!disponible || cantidad < 1 || carritoOcupado) return;

    setAvisoCompra({ id, mensaje: "" });

    const agregado = await agregarProducto(producto, cantidad);

    setAvisoCompra({
      id,
      mensaje: agregado
        ? "Producto agregado al carrito."
        : "No pudimos agregar el producto. Revisá tu carrito.",
    });
  }

  return (
    <section
      className="detalle-producto"
      aria-labelledby="detalle-titulo"
    >
      <Link to="/productos" className="volver-catalogo">
        ← Volver al catálogo
      </Link>

      <div className="detalle-producto-card">
        <div className="detalle-producto-visual">
          <GaleriaProducto
            key={id}
            producto={producto}
          />
        </div>

        <div className="detalle-producto-info">
          <span className="detalle-producto-categoria">
            {producto.categoria || "Tecnología"}
          </span>

          <h1 id="detalle-titulo">{producto.nombre}</h1>

          {producto.descripcion && (
            <p className="detalle-producto-descripcion">
              {producto.descripcion}
            </p>
          )}

          <PrecioProducto
          producto={producto}
          className="detalle-producto-precio"
        />

          <p
            className={
              disponible
                ? stock <= 3
                  ? "detalle-stock-bajo"
                  : "producto-disponible"
                : "producto-sin-stock"
            }
          >
            {disponible
              ? stock <= 3
                ? "Últimas " + stock + (stock === 1 ? " unidad" : " unidades")
                : "En stock (" + stock + " disponibles)"
              : "Sin stock"}
          </p>

          {disponible && (
            <div className="detalle-cantidad">
              <span>Cantidad</span>

              <div className="detalle-cantidad-controles">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  disabled={cantidad <= 1 || carritoOcupado}
                  onClick={() => cambiarCantidad(cantidad - 1)}
                >−</button>

                <output aria-live="polite">{cantidad}</output>

                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  disabled={cantidad >= maximo || carritoOcupado}
                  onClick={() => cambiarCantidad(cantidad + 1)}
                >+</button>
              </div>

              <strong>
                Subtotal: {formatoPrecio.format(
                  Number(producto.precio) * cantidad
                )}
              </strong>

              {maximo === 0 && (
                <p>Ya tenés el stock disponible en tu carrito.</p>
              )}
            </div>
          )}

          <button
            type="button"
            className="detalle-producto-boton"
            disabled={!disponible || maximo === 0 || carritoOcupado}
            onClick={agregarAlCarrito}
            aria-label={`Agregar ${producto.nombre} al carrito`}
          >
            {disponible
              ? "Agregar al carrito"
              : "Producto sin stock"}
          </button>

          {avisoCompra.id === id && avisoCompra.mensaje && (
            <p role="status" className="detalle-aviso-compra">
              {avisoCompra.mensaje}
            </p>
          )}

          <Link
            to="/carrito"
            className="detalle-producto-ver-carrito"
          >
            Ver mi carrito
          </Link>

          <p className="detalle-producto-demo">
            Checkout simulado: no se cobra nada.
          </p>
        </div>
      </div>

      {especificaciones.length > 0 && (
        <section
          className="detalle-especificaciones"
          aria-labelledby="titulo-especificaciones"
        >
          <h2 id="titulo-especificaciones">Especificaciones</h2>

          <dl>
            {especificaciones.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt>{nombre}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {relacionados.length > 0 && (
        <section
          className="detalle-relacionados"
          aria-labelledby="titulo-relacionados"
        >
          <h2 id="titulo-relacionados">
            Productos relacionados
          </h2>

          <div className="detalle-relacionados-grid">
            {relacionados.map(item => (
              <ProductCard
                key={item.id}
                producto={item}
                onAgregarCarrito={agregarProducto}
                bloqueado={carritoOcupado}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default DetalleProducto;
