import logoFooter from "../assets/diseno-final/logo-footer.svg";
import { Link } from "react-router-dom";

const categorias = [
  "Computación",
  "Accesorios",
  "Periféricos",
  "Muebles",
  "Almacenamiento externo",
];

function Footer() {
  return (
    <footer className="site-footer nm-footer">
      <div className="site-footer__content">
        <div className="nm-footer-marca">
          <Link to="/" aria-label="NovaMarket - Ir al inicio">
            <img src={logoFooter} alt="NovaMarket" />
          </Link>
          <p>Tu mundo tecnológico en un solo lugar.</p>
        </div>

        <details className="nm-footer-grupo" open>
          <summary>Tienda</summary>
          <div className="nm-footer-lista">
            <Link to="/productos">Productos</Link>
            <Link to="/carrito">Carrito</Link>
            <Link to="/login">Ingresar</Link>
          </div>
        </details>

        <details className="nm-footer-grupo" open>
          <summary>Categorías</summary>
          <div className="nm-footer-lista">
            {categorias.map((categoria) => (
              <Link
                key={categoria}
                to={`/productos?categoria=${encodeURIComponent(categoria)}`}
              >
                {categoria}
              </Link>
            ))}
          </div>
        </details>

        <details className="nm-footer-grupo" open>
          <summary>Ayuda</summary>
          <div className="nm-footer-lista">
            <Link to="/productos">Explorar productos</Link>
            <Link to="/carrito">Consultar carrito</Link>
            <p>Las compras son simuladas y no generan cobros reales.</p>
          </div>
        </details>
      </div>

      <p className="site-footer__legal">
        © {new Date().getFullYear()} NovaMarket · Checkout simulado, sin pago real.
      </p>
    </footer>
  );
}

export default Footer;
