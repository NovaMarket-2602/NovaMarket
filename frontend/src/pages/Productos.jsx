import estadoVacio from "../assets/ux/empty_state_sin_productos.svg";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import { catalogoDemo as productosDemo } from "../data/catalogoDemo";
import { useCart } from "../context/useCart";

import {
  obtenerProductos,
  obtenerCategorias,
} from "../services/productosService";

import { adaptarProductos } from "../services/productosAdapter";
import { registrarEvento } from "../services/trackingService";

// API desactivada hasta que Backend esté disponible.
const USAR_API = import.meta.env.VITE_USAR_API === "true";

const USOS = {
  OFFICE: "Trabajo",
  ESTUDIO: "Estudio",
  GAMING: "Gaming",
};

function normalizarUso(valor) {
  const uso = String(valor ?? "").trim().toUpperCase();
  return Object.hasOwn(USOS, uso) ? uso : "";
}

function normalizarFiltro(valor) {
  return String(valor ?? "").trim().toLowerCase();
}

function obtenerOpciones(productos, campo, seleccionado) {
  const opciones = new Map();

  for (const producto of productos) {
    const etiqueta = String(producto[campo] ?? "").trim();
    const valor = normalizarFiltro(etiqueta);

    if (valor && !opciones.has(valor)) {
      opciones.set(valor, etiqueta);
    }
  }

  if (seleccionado && !opciones.has(seleccionado)) {
    opciones.set(seleccionado, seleccionado);
  }

  return [...opciones.entries()].sort(
    (a, b) => a[1].localeCompare(b[1], "es-AR")
  );
}

function leerPrecio(valor) {
  if (valor === null || valor.trim() === "") return "";

  const numero = Number(valor);

  return Number.isFinite(numero) && numero >= 0
    ? String(numero)
    : "";
}

function Productos() {
  const {
    agregarProducto,
    cargando: carritoCargando,
    procesando: carritoProcesando,
    errorCarga,
  } = useCart();

  const carritoOcupado = Boolean(
    carritoCargando || carritoProcesando || errorCarga
  );

  // Leer la categoría seleccionada desde Home.
  const [searchParams, setSearchParams] = useSearchParams();

  const categoriasSeleccionadas = [...new Set(
    searchParams.getAll("categoria").filter(v => v && v !== "Todas")
  )];
  const categoria = categoriasSeleccionadas[0] || "Todas";

  const [productos, setProductos] = useState(
    USAR_API ? [] : productosDemo
  );

  const uso = normalizarUso(searchParams.get("uso"));

  const mostrarFiltroUso =
    Boolean(uso) ||
    productos.some(p => normalizarUso(p.uso));

  const busqueda = searchParams.get("busqueda") || "";
  const marcasSeleccionadas = [...new Set(
    searchParams.getAll("marca").map(normalizarFiltro).filter(Boolean)
  )];
  const marca = marcasSeleccionadas[0] || "";
  const color = normalizarFiltro(searchParams.get("color"));
  const precioMin = leerPrecio(searchParams.get("precioMin"));
  const precioMax = leerPrecio(searchParams.get("precioMax"));

  const soloStock = searchParams.get("stock") === "true";
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);

  const paginaSolicitada = Math.max(
    1,
    parseInt(searchParams.get("pagina"), 10) || 1
  );

  const ordenSolicitado = searchParams.get("orden");

  const orden = ["precio-asc", "precio-desc"].includes(ordenSolicitado)
    ? ordenSolicitado
    : "";

  const rangoInvalido =
    precioMin !== "" &&
    precioMax !== "" &&
    Number(precioMin) > Number(precioMax);

  function cambiarFiltro(campo, valor, reemplazarHistorial = false) {
    const filtroRegistrable =
      ["marca", "color", "uso"].includes(campo);

    if (filtroRegistrable) {
      const valoresActuales = { marca, color, uso };
      const valorActual = valoresActuales[campo];

      if (valor === valorActual) return;

      const valorValido = productos.some(
        producto => campo === "uso"
          ? normalizarUso(producto.uso) === valor
          : normalizarFiltro(producto[campo]) === valor
      );

      if (valor && valorValido && !cargando && !error) {
        registrarEvento("filter_applied", {
          filter_type: campo,
          filter_value: valor,
        });
      }
    }

    setSearchParams((anteriores) => {
      const parametros = new URLSearchParams(anteriores);

      if (campo !== "pagina") {
        parametros.delete("pagina");
      }

      if (valor) {
        parametros.set(campo, valor);
      } else {
        parametros.delete(campo);
      }

      return parametros;
    }, { replace: reemplazarHistorial });
  }


  const rangoInicioEdicion = useRef(null);

  function iniciarEdicionPrecio() {
    if (rangoInicioEdicion.current === null) {
      rangoInicioEdicion.current =
        precioMin + "|" + precioMax;
    }
  }

  function finalizarEdicionPrecio(e) {
    const siguiente = e.relatedTarget?.id;

    if (
      siguiente === "precio-min" ||
      siguiente === "precio-max"
    ) return;

    const anterior = rangoInicioEdicion.current;
    rangoInicioEdicion.current = null;

    const actual = precioMin + "|" + precioMax;

    if (
      anterior === null ||
      anterior === actual ||
      rangoInvalido ||
      cargando ||
      error ||
      (precioMin === "" && precioMax === "")
    ) return;

    registrarEvento("filter_applied", {
      filter_type: "precio",
      filter_value:
        (precioMin || "sin-minimo") + " - " +
        (precioMax || "sin-maximo"),
      ...(precioMin !== "" && {
        price_min: Number(precioMin),
      }),
      ...(precioMax !== "" && {
        price_max: Number(precioMax),
      }),
      currency: "ARS",
    });
  }

  function limpiarFiltros() {
    setSearchParams((anteriores) => {
      const parametros = new URLSearchParams(anteriores);

      ["categoria", "uso", "marca", "color", "busqueda", "precioMin", "precioMax", "orden", "stock", "pagina"].forEach(
        campo => parametros.delete(campo)
      );

      return parametros;
    });
  }

  function cambiarBusqueda(valor) {
    setSearchParams((anteriores) => {
      const parametros = new URLSearchParams(anteriores);

      parametros.delete("pagina");

      if (valor) {
        parametros.set("busqueda", valor);
      } else {
        parametros.delete("busqueda");
      }

      return parametros;
    }, { replace: true });
  }

  const [categorias, setCategorias] = useState([
    "Todas",
    ...new Set(
      productosDemo.map((producto) => producto.categoria)
        .filter(Boolean)
    ),
  ]);

  const [cargando, setCargando] = useState(USAR_API);
  const [error, setError] = useState("");
  const vistaCatalogoRegistrada = useRef(false);

  // Cargar catálogo real cuando Backend esté disponible.
  useEffect(() => {
    if (!USAR_API) return;

    let activo = true;

    async function cargarCatalogo() {
      try {
        const [respuestaProductos, respuestaCategorias] =
          await Promise.all([
            obtenerProductos(),
            obtenerCategorias(),
          ]);

        if (!activo) return;

        if (
          !Array.isArray(respuestaProductos?.items) ||
          !Array.isArray(respuestaCategorias)
        ) {
          throw new Error("Formato de respuesta incorrecto");
        }

        const productosAdaptados = adaptarProductos(
          respuestaProductos.items,
          respuestaCategorias
        );

        setProductos(productosAdaptados);

        setCategorias([
          "Todas",
          ...new Set(
            respuestaCategorias.map((cat) => cat.name)
          ),
        ]);
      } catch (err) {
        if (activo) {
          setError(
            err.message || "No se pudo cargar el catálogo"
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarCatalogo();

    return () => {
      activo = false;
    };
  }, []);

  // Registrar una vista por entrada al catalogo.
  useEffect(() => {
    if (cargando || error || vistaCatalogoRegistrada.current) {
      return;
    }

    vistaCatalogoRegistrada.current = true;

    const parametros = {
      list_name: "Catalogo general",
    };

    if (categoria !== "Todas" && categorias.includes(categoria)) {
      parametros.item_category = categoria;
    }

    registrarEvento("view_item_list", parametros);
  }, [cargando, error, categoria, categorias]);

  // Cambiar la categoría y actualizar la URL.
  function alternarFiltro(campo, valor) {
    const seleccionados = campo === "categoria"
      ? categoriasSeleccionadas
      : marcasSeleccionadas;

    const quitar = seleccionados.includes(valor);

    if (!quitar && !cargando && !error) {
      registrarEvento("filter_applied", {
        filter_type: campo,
        filter_value: valor,
      });
    }

    setSearchParams(anteriores => {
      const parametros = new URLSearchParams(anteriores);
      parametros.delete("pagina");
      parametros.delete(campo);

      const siguientes = quitar
        ? seleccionados.filter(v => v !== valor)
        : [...seleccionados, valor];

      siguientes.forEach(v => parametros.append(campo, v));
      return parametros;
    });
  }

  // Incluir la categoría recibida desde Home
  // aunque todavía no tenga productos de demostración.
  const opcionesCategoria = [
    ...new Set([...categorias, ...categoriasSeleccionadas].filter(v => v !== "Todas")),
  ];

  const marcas = [...new Map([
    ...marcasSeleccionadas.map(v => [v, v]),
    ...obtenerOpciones(productos, "marca", marca)
  ]).entries()];
  const colores = obtenerOpciones(productos, "color", color);

  // Combinar búsqueda, categoría, marca y color.
  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriasSeleccionadas.length === 0 ||
      categoriasSeleccionadas.includes(producto.categoria);

    const coincideUso =
      !uso || normalizarUso(producto.uso) === uso;

    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());

    const coincideMarca =
      marcasSeleccionadas.length === 0 ||
      marcasSeleccionadas.includes(normalizarFiltro(producto.marca));

    const coincideColor =
      !color || normalizarFiltro(producto.color) === color;

    const precio = Number(producto.precio);

    const coincidePrecio =
      Number.isFinite(precio) &&
      (precioMin === "" || precio >= Number(precioMin)) &&
      (precioMax === "" || precio <= Number(precioMax));

    return coincideCategoria &&
      coincideUso &&
      coincideBusqueda &&
      coincideMarca &&
      coincideColor &&
      coincidePrecio &&
      (!soloStock || Number(producto.stock) > 0);
  });

  if (orden === "precio-asc") {
    productosFiltrados.sort(
      (a, b) => Number(a.precio) - Number(b.precio)
    );
  }

  if (orden === "precio-desc") {
    productosFiltrados.sort(
      (a, b) => Number(b.precio) - Number(a.precio)
    );
  }

  const filtrosActivos = [
    ...categoriasSeleccionadas.map(v => ({
      campo: "categoria", valor: v, etiqueta: v
    })),
    ...marcasSeleccionadas.map(v => ({
      campo: "marca", valor: v,
      etiqueta: marcas.find(([valor]) => valor === v)?.[1] || v
    })),
    ...(uso ? [{ campo: "uso", etiqueta: USOS[uso] }] : []),
    ...(color ? [{ campo: "color", etiqueta: color }] : []),
    ...(busqueda ? [{ campo: "busqueda", etiqueta: busqueda }] : []),
    ...(precioMin !== "" ? [{
      campo: "precioMin", etiqueta: "Desde $" + precioMin
    }] : []),
    ...(precioMax !== "" ? [{
      campo: "precioMax", etiqueta: "Hasta $" + precioMax
    }] : []),
    ...(soloStock ? [{
      campo: "stock", etiqueta: "Solo con stock"
    }] : [])
  ];

  function quitarFiltro(filtro) {
    if (["categoria", "marca"].includes(filtro.campo)) {
      alternarFiltro(filtro.campo, filtro.valor);
    } else {
      cambiarFiltro(filtro.campo, "");
    }
  }

  const productosPorPagina = 12;

  const totalPaginas = Math.max(
    1,
    Math.ceil(productosFiltrados.length / productosPorPagina)
  );

  const paginaActual = Math.min(
    paginaSolicitada,
    totalPaginas
  );

  const productosVisibles = productosFiltrados.slice(
    (paginaActual - 1) * productosPorPagina,
    paginaActual * productosPorPagina
  );

  function cambiarPagina(pagina) {
    cambiarFiltro("pagina", pagina === 1 ? "" : String(pagina));
    document.getElementById("titulo-catalogo")?.scrollIntoView({
      block: "start"
    });
  }

  const handleAgregarCarrito = (producto) => {
    agregarProducto(producto);
  };

  return (
    <section className="productos">
      <h1 id="titulo-catalogo">Catálogo de productos</h1>

      <p>
        Explorá productos para trabajar, estudiar y disfrutar.
      </p>

      <div className="buscador">
        <label htmlFor="buscar-producto">
          Buscar productos
        </label>

        <input
          id="buscar-producto"
          type="search"
          placeholder="¿Qué producto estás buscando?"
          value={busqueda}
          onChange={(e) => cambiarBusqueda(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="catalogo-filtros-toggle"
        aria-expanded={filtrosAbiertos}
        aria-controls="panel-filtros"
        onClick={() => setFiltrosAbiertos(valor => !valor)}
      >
        {filtrosAbiertos ? "Ocultar filtros" : "Filtrar"}
      </button>

      <div className="catalogo-layout">
        <aside
          id="panel-filtros"
          aria-label="Filtros del catálogo"
          className={filtrosAbiertos
            ? "catalogo-sidebar abierta"
            : "catalogo-sidebar"}
        >
          <h2>Filtros</h2>

          <div className="filtros-avanzados">
      <fieldset className="catalogo-opciones">
          <legend>Categorías</legend>
          {opcionesCategoria.map(cat => (
            <label key={cat}>
              <input
                type="checkbox"
                checked={categoriasSeleccionadas.includes(cat)}
                onChange={() => alternarFiltro("categoria", cat)}
              />
              <span>{cat}</span>
            </label>
          ))}
        </fieldset>

        {mostrarFiltroUso && (
          <div className="filtros">
            <label htmlFor="filtro-uso">Uso:</label>
            <select
              id="filtro-uso"
              value={uso}
              onChange={e =>
                cambiarFiltro("uso", e.target.value)
              }
            >
              <option value="">Todos los usos</option>
              {Object.entries(USOS).map(([valor, etiqueta]) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
          </div>
        )}

        <fieldset className="catalogo-opciones">
          <legend>Marcas</legend>
          {marcas.map(([valor, etiqueta]) => (
            <label key={valor}>
              <input
                type="checkbox"
                checked={marcasSeleccionadas.includes(valor)}
                onChange={() => alternarFiltro("marca", valor)}
              />
              <span>{etiqueta}</span>
            </label>
          ))}
        </fieldset>

        <div className="filtros">
          <label htmlFor="filtro-color">Color:</label>

          <select
            id="filtro-color"
            value={color}
            onChange={e => cambiarFiltro("color", e.target.value)}
          >
            <option value="">Todos los colores</option>
            {colores.map(([valor, etiqueta]) => (
              <option key={valor} value={valor}>
                {etiqueta}
              </option>
            ))}
          </select>
        </div>

        <div className="filtros">
          <label htmlFor="precio-min">
            Precio mínimo ($)
          </label>

          <input
            id="precio-min"
            type="number"
            min="0"
            step="any"
            placeholder="Sin mínimo"
            value={precioMin}
            aria-invalid={rangoInvalido}
            onFocus={iniciarEdicionPrecio}
            onBlur={finalizarEdicionPrecio}
            onKeyDown={e => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            onChange={e =>
              cambiarFiltro("precioMin", leerPrecio(e.target.value), true)
            }
          />
        </div>

        <div className="filtros">
          <label htmlFor="precio-max">
            Precio máximo ($)
          </label>

          <input
            id="precio-max"
            type="number"
            min="0"
            step="any"
            placeholder="Sin máximo"
            value={precioMax}
            aria-invalid={rangoInvalido}
            onFocus={iniciarEdicionPrecio}
            onBlur={finalizarEdicionPrecio}
            onKeyDown={e => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            onChange={e =>
              cambiarFiltro("precioMax", leerPrecio(e.target.value), true)
            }
          />
        </div>

        <label className="catalogo-stock">
          <input
            type="checkbox"
            checked={soloStock}
            onChange={e =>
              cambiarFiltro("stock", e.target.checked ? "true" : "")
            }
          />
          Solo con stock
        </label>
      </div>

      {(categoria !== "Todas" || uso || marca || color || busqueda ||
        precioMin !== "" || precioMax !== "" || orden || soloStock) && (
        <button
          type="button"
          className="limpiar-filtros"
          onClick={limpiarFiltros}
        >
          Limpiar búsqueda y filtros
        </button>
      )}

        </aside>

        <div className="catalogo-resultados">
          <div className="catalogo-barra">
            <p role="status">
              {!cargando && !error && !rangoInvalido
                ? productosFiltrados.length + " productos"
                : ""}
            </p>

                    <div className="filtros">
          <label htmlFor="orden-productos">
            Ordenar por:
          </label>

          <select
            id="orden-productos"
            value={orden}
            onChange={e => cambiarFiltro("orden", e.target.value)}
          >
            <option value="">Predeterminado</option>
            <option value="precio-asc">Menor precio</option>
            <option value="precio-desc">Mayor precio</option>
          </select>
        </div>
          </div>

      {filtrosActivos.length > 0 && (
        <div className="catalogo-chips" aria-label="Filtros activos">
          {filtrosActivos.map(filtro => (
            <button
              type="button"
              key={filtro.campo + ":" + (filtro.valor || "")}
              onClick={() => quitarFiltro(filtro)}
              aria-label={"Quitar filtro " + filtro.etiqueta}
            >
              {filtro.etiqueta}
              <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}

      {cargando ? (
        <p role="status">Cargando productos...</p>
      ) : error ? (
        <p role="alert" className="sin-resultados">
          Error: {error}
        </p>
      ) : rangoInvalido ? (
        <p className="sin-resultados" role="alert">
          El precio mínimo no puede superar al máximo.
        </p>
      ) : productosFiltrados.length === 0 ? (
        <div className="sin-resultados catalogo-vacio">
          <img
            src={estadoVacio}
            alt=""
            className="catalogo-vacio__imagen"
          />
          <h2>
            {categoriasSeleccionadas.length > 0 &&
            !productos.some(p =>
              categoriasSeleccionadas.includes(p.categoria)
            )
              ? "¡Todavía hay mucho por descubrir!"
              : busqueda.trim()
                ? "No encontramos lo que buscás"
                : "Ampliá tus opciones"}
          </h2>
          <p role="status">
            {categoriasSeleccionadas.length > 0 &&
            !productos.some(p =>
              categoriasSeleccionadas.includes(p.categoria)
            )
              ? "Por el momento, no hay productos disponibles en esta categoría. Encontrá otras opciones en nuestro catálogo."
              : busqueda.trim()
                ? "Probá con otras palabras o explorá nuestras categorías para encontrar lo que necesitás."
                : "No encontramos productos con los filtros seleccionados. Modificalos para descubrir más alternativas."}
          </p>
          <button
            type="button"
            className="limpiar-filtros"
            onClick={limpiarFiltros}
          >
            Limpiar búsqueda y filtros
          </button>
        </div>
      ) : (
        <div className="productos-grid">
          {productosVisibles.map((producto) => (
            <ProductCard
              key={producto.id}
              producto={producto}
              onAgregarCarrito={handleAgregarCarrito}
              bloqueado={carritoOcupado}
            />
          ))}
        </div>
      )}
          {!cargando && !error && !rangoInvalido &&
            totalPaginas > 1 && (
              <nav
                className="catalogo-paginacion"
                aria-label="Paginación del catálogo"
              >
                <button
                  type="button"
                  disabled={paginaActual === 1}
                  onClick={() => cambiarPagina(paginaActual - 1)}
                >
                  Anterior
                </button>

                {Array.from(
                  { length: totalPaginas },
                  (_, i) => i + 1
                ).map(pagina => (
                  <button
                    type="button"
                    key={pagina}
                    aria-current={paginaActual === pagina
                      ? "page"
                      : undefined}
                    aria-label={"Página " + pagina}
                    onClick={() => cambiarPagina(pagina)}
                  >
                    {pagina}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={paginaActual === totalPaginas}
                  onClick={() => cambiarPagina(paginaActual + 1)}
                >
                  Siguiente
                </button>
              </nav>
          )}
        </div>
      </div>
    </section>
  );
}

export default Productos;
