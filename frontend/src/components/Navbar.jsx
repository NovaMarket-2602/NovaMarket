import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useCart } from "../context/useCart";
import logoNovaMarket from "../assets/diseno-final/logo-navbar.svg";

function Navbar() {
  const {
    usuario,
    isAuthenticated,
    isAdmin,
    logout,
  } = useAuth();

  const navigate = useNavigate();
  const { cantidadTotal } = useCart();

  function buscarProducto(event) {
    event.preventDefault();

    const formulario = event.currentTarget;
    const datos = new FormData(formulario);
    const termino = String(datos.get("busqueda") || "").trim();

    const parametros = new URLSearchParams();

    if (termino) {
      parametros.set("busqueda", termino);
    }

    navigate({
      pathname: "/productos",
      search: parametros.toString(),
    });

    formulario.reset();
  }

  function cerrarSesion() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header>
      <nav className="navbar-principal" aria-label="Navegación principal">
        <Link to="/" aria-label="NovaMarket - Ir al inicio">
          <img
            src={logoNovaMarket}
            alt="NovaMarket"
            style={{
              width: "180px",
              maxWidth: "100%",
              height: "auto",
              display: "block",
              backgroundColor: "#ffffff",
              padding: "8px 12px",
              borderRadius: "12px",
              boxSizing: "border-box",
            }}
          />
        </Link>

        <form
          className="navbar-buscador"
          role="search"
          aria-label="Buscar en el catálogo"
          onSubmit={buscarProducto}
        >
          <input
            type="search"
            name="busqueda"
            aria-label="Buscar productos"
            placeholder="¿Qué producto estás buscando?"
            maxLength={120}
          />

          <button type="submit">Buscar</button>
        </form>

        <div className="navbar-enlaces">
          <Link to="/productos">Productos</Link>
          <Link
            to="/carrito"
            aria-label={`Carrito: ${cantidadTotal} unidades`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              whiteSpace: "nowrap",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Carrito</span>
            <span
              aria-live="polite"
              aria-atomic="true"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "24px",
                height: "24px",
                padding: "0 5px",
                borderRadius: "999px",
                backgroundColor: "#2864F0",
                color: "#ffffff",
                fontSize: "12px",
                fontWeight: 600,
                boxSizing: "border-box",
              }}
            >
              {cantidadTotal}
            </span>
          </Link>

          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/admin">Administración</Link>
              )}

              {!isAdmin && (
                <Link to="/mis-pedidos">Mis pedidos</Link>
              )}

              <span>Hola, {usuario.nombre}</span>

              <button type="button" onClick={cerrarSesion}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login">Ingresar</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
