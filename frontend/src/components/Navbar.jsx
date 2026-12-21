import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useCart } from "../context/useCart";
import logoNovaMarket from "../assets/diseno-final/logo-navbar.svg";

function Navbar() {
  const { usuario, isAuthenticated, isAdmin, logout } = useAuth();
  const { cantidadTotal } = useCart();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const [perfilAbierto, setPerfilAbierto] = useState(false);
  const perfilRef = useRef(null);
  const botonPerfilRef = useRef(null);
  const nombre = String(usuario?.nombre || (isAdmin ? "Admin" : "Cliente")).trim();
  const inicial = nombre.charAt(0).toUpperCase() || "?";

  useEffect(() => {
    if (!perfilAbierto) return;

    function detectarClic(event) {
      if (!perfilRef.current?.contains(event.target)) {
        setPerfilAbierto(false);
      }
    }

    document.addEventListener("pointerdown", detectarClic);
    return () => document.removeEventListener("pointerdown", detectarClic);
  }, [perfilAbierto]);

  function cerrarMenu() {
    setMenuAbierto(false);
    setPerfilAbierto(false);
  }

  function buscarProducto(event) {
    event.preventDefault();

    const formulario = event.currentTarget;
    const datos = new FormData(formulario);
    const termino = String(datos.get("busqueda") || "").trim();
    const parametros = new URLSearchParams();

    if (termino) {
      parametros.set("busqueda", termino);
    }

    cerrarMenu();

    navigate({
      pathname: "/productos",
      search: parametros.toString(),
    });

    formulario.reset();
  }

  function cerrarSesion() {
    cerrarMenu();
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header className="nm-header">
      <nav
        className="navbar-principal"
        aria-label="Navegación principal"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            if (perfilAbierto) {
              setPerfilAbierto(false);
              botonPerfilRef.current?.focus();
            } else if (menuAbierto) {
              cerrarMenu();
              document.getElementById("nm-menu-toggle")?.focus();
            }
          }
        }}
      >
        <button
          id="nm-menu-toggle"
          type="button"
          className="nm-menu-toggle"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="nm-menu"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuAbierto ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>

        <Link
          to="/"
          className="nm-logo"
          aria-label="NovaMarket - Ir al inicio"
          onClick={cerrarMenu}
        >
          <img src={logoNovaMarket} alt="NovaMarket" />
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
            placeholder="Buscar productos"
            maxLength={120}
          />
          <button type="submit">Buscar</button>
        </form>

        <div
          id="nm-menu"
          className={`navbar-enlaces${menuAbierto ? " nm-menu-abierto" : ""}`}
        >
          <Link to="/productos" onClick={cerrarMenu}>
            Productos
          </Link>

          {isAuthenticated ? (
            <div className="nm-perfil" ref={perfilRef}>
              <button
                ref={botonPerfilRef}
                type="button"
                className="nm-perfil-toggle"
                aria-label="Menú de mi cuenta"
                aria-expanded={perfilAbierto}
                aria-controls="nm-perfil-menu"
                onClick={() => setPerfilAbierto((actual) => !actual)}
              >
                <span className={`nm-avatar${isAdmin ? " nm-avatar-admin" : ""}`}>
                  {inicial}
                </span>
                <span className="nm-perfil-nombre">{nombre}</span>
                <svg width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {perfilAbierto && (
                <div id="nm-perfil-menu" className="nm-perfil-menu">
                  <div className="nm-perfil-identidad">
                    <strong>{nombre}</strong>
                    <small>{isAdmin ? "Administrador" : "Mi cuenta"}</small>
                  </div>

                  <Link
                    to={isAdmin ? "/admin" : "/mis-pedidos"}
                    onClick={cerrarMenu}
                  >
                    {isAdmin ? "Panel de administración" : "Mis pedidos"}
                  </Link>

                  <button type="button" onClick={cerrarSesion}>
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" onClick={cerrarMenu}>
              Ingresar
            </Link>
          )}
        </div>

        <Link
          to="/carrito"
          className="nm-carrito"
          aria-label={`Carrito: ${cantidadTotal} unidades`}
          onClick={cerrarMenu}
        >
          <svg
            width="24"
            height="24"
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

          <span className="nm-carrito-texto">Carrito</span>

          <span
            className="nm-carrito-contador"
            aria-live="polite"
            aria-atomic="true"
          >
            {cantidadTotal}
          </span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
