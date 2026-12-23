import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ProductCard from "./ProductCard";
import { useCart } from "../context/useCart";
import { catalogoDemo } from "../data/catalogoDemo";
import {
  obtenerProductos,
  obtenerCategorias,
} from "../services/productosService";
import { adaptarProductos } from "../services/productosAdapter";

const USAR_API = import.meta.env.VITE_USAR_API === "true";

const CODIGOS_DESTACADOS = [
  "C_01",
  "P_01",
  "M_01",
  "A_01",
];

function seleccionarDestacados(productos) {
  const disponibles = productos.filter(
    producto => Number(producto.stock) > 0
  );

  const seleccionados = CODIGOS_DESTACADOS
    .map(codigo =>
      disponibles.find(producto => producto.codigo === codigo)
    )
    .filter(Boolean);

  const restantes = disponibles.filter(
    producto =>
      !seleccionados.some(item => item.id === producto.id)
  );

  return [...seleccionados, ...restantes].slice(0, 4);
}

function ProductosDestacados() {
  const {
    agregarProducto,
    cargando: carritoCargando,
    procesando,
    errorCarga,
  } = useCart();

  const [productos, setProductos] = useState(
    () => USAR_API ? [] : seleccionarDestacados(catalogoDemo)
  );

  const [cargando, setCargando] = useState(USAR_API);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!USAR_API) return;

    let activo = true;

    async function cargar() {
      try {
        const [respuesta, categorias] = await Promise.all([
          obtenerProductos(),
          obtenerCategorias(),
        ]);

        if (!activo) return;

        setProductos(
          seleccionarDestacados(
            adaptarProductos(respuesta.items, categorias)
          )
        );
      } catch {
        if (activo) setError(true);
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <section
      className="destacados-home"
      aria-labelledby="titulo-destacados"
    >
      <div className="destacados-home__encabezado">
        <h2 id="titulo-destacados">
          Productos destacados
        </h2>

        <Link to="/productos">
          Ver todos los productos
        </Link>
      </div>

      {cargando ? (
        <p role="status">Cargando productos...</p>
      ) : error ? (
        <p role="status">
          No pudimos cargar los productos destacados.
        </p>
      ) : productos.length === 0 ? (
        <p>Próximamente, más productos para vos.</p>
      ) : (
        <div className="destacados-home__grid">
          {productos.map(producto => (
            <ProductCard
              key={producto.id}
              producto={producto}
              onAgregarCarrito={agregarProducto}
              bloqueado={Boolean(
                carritoCargando || procesando || errorCarga
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductosDestacados;
